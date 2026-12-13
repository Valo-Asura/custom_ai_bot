"""Durable, compare-and-swap ingestion jobs for SQLite and MongoDB.

With MongoDB the job and original bytes live in the uploaded document.
This keeps admission and publication atomic on standalone MongoDB as well as Atlas.
With SQLite the same guarantees come from transactions and cascading foreign keys.
"""

from __future__ import annotations

import hashlib
import time
from typing import Any
from uuid import uuid4

from pymongo.errors import DuplicateKeyError

from backend.database.connection import get_db
from backend.database.mongo_adapter import MongoDatabase, mongo_timestamp
from backend.models.vectors import model_namespace

Job = dict[str, Any]
FIELDS = (
    'job_id',
    'document_id',
    'user_id',
    'bot_id',
    'filename',
    'file_type',
    'mime_type',
    'sha256',
    'size_bytes',
    'pinecone_namespace',
    'request_id',
    'embedding_provider',
    'embedding_model',
    'status',
    'phase',
    'revision',
    'attempt_count',
    'delivery_attempts',
    'execution_id',
    'worker_token',
    'lease_until',
    'result_status',
    'result_chunks',
    'chunk_count',
    'error_code',
    'error_message',
    'created_at',
    'updated_at',
    'started_at',
    'completed_at',
    'cleanup_namespace',
)
_COLUMNS = ', '.join(FIELDS)
_PROJECTION = {'_id': 0, **dict.fromkeys(FIELDS, 1)}
_STAGES = ('EXTRACTING', 'CHUNKING', 'EMBEDDING', 'INDEXING')


class DocumentLimit(ValueError):
    pass


def target_namespace(job: Job) -> str:
    return model_namespace(job['user_id'], job['embedding_provider'], job['embedding_model'])


def select_model(job: Job, provider: str, model: str) -> tuple[Job, bool]:
    """Reuse the document slot and source. Only finish() switches the published index."""
    if job['phase'] == 'DELETING':
        raise ValueError('Finish deleting this document before uploading it again.')
    if (provider, model) == (job['embedding_provider'], job['embedding_model']):
        return job, False
    if job['phase'] != 'DONE' or job.get('cleanup_namespace'):
        raise ValueError(
            'Wait for the current indexing or cleanup operation before changing models.'
        )
    target = model_namespace(job['user_id'], provider, model)
    if job['chunk_count'] and job['pinecone_namespace'] == target:
        # Returning to the published model after a failed replacement.
        updated = _change(
            job,
            embedding_provider=provider,
            embedding_model=model,
            status='READY',
            result_status='READY',
            result_chunks=job['chunk_count'],
            error_message=None,
            error_code=None,
        )
        if updated:
            return updated, False
    else:
        updated = _requeue(
            job,
            0,
            request_id=str(uuid4()),
            attempt_count=0,
            delivery_attempts=0,
            started_at=None,
            embedding_provider=provider,
            embedding_model=model,
        )
        if updated:
            return updated, True
    latest = get_job(job['job_id'], job['user_id'])
    if latest and (latest['embedding_provider'], latest['embedding_model']) == (provider, model):
        return latest, False
    raise ValueError('Document changed. Refresh the page and try again.')


def create_job(
    user_id: int,
    filename: str,
    file_type: str,
    mime_type: str,
    content: bytes,
    embedding_provider: str,
    embedding_model: str,
) -> tuple[Job, bool]:

    db = get_db()
    now = time.time()
    job_id = str(uuid4())
    digest = hashlib.sha256(content).hexdigest()
    namespace = model_namespace(user_id, embedding_provider, embedding_model)
    job = dict(
        job_id=job_id,
        user_id=user_id,
        bot_id=user_id,
        filename=filename,
        file_type=file_type,
        mime_type=mime_type,
        sha256=digest,
        size_bytes=len(content),
        pinecone_namespace=namespace,
        request_id=str(uuid4()),
        embedding_provider=embedding_provider,
        embedding_model=embedding_model,
        status='QUEUED',
        phase='SCHEDULED',
        revision=0,
        attempt_count=0,
        delivery_attempts=0,
        execution_id=None,
        worker_token=None,
        lease_until=0,
        result_status=None,
        result_chunks=0,
        chunk_count=0,
        error_code=None,
        error_message=None,
        created_at=now,
        updated_at=now,
        started_at=None,
        completed_at=None,
        cleanup_namespace=None,
    )
    # This is an opaque storage key, never a path supplied by the client.
    storage_key = f'{job_id}.{file_type}'
    if isinstance(db, MongoDatabase):
        docs = db._collection('uploaded_documents')
        existing = docs.find_one({'user_id': user_id, 'sha256': digest}, _PROJECTION)
        if existing:
            return select_model(existing, embedding_provider, embedding_model)
        # Each unique slot reserves one of the account's two document places.
        # Concurrent admissions contend on the indexed insert, including equal hashes.
        legacy_count = docs.count_documents({'user_id': user_id, 'job_id': {'$exists': False}})
        document_id = db._next_sequence('uploaded_documents')
        job['document_id'] = document_id
        for slot in range(max(0, 2 - legacy_count)):
            try:
                docs.insert_one(
                    {
                        **job,
                        'id': document_id,
                        'content': content,
                        'original_filename': filename,
                        'stored_filename': storage_key,
                        'uploaded_at': mongo_timestamp(),
                        'ingestion_slot': slot,
                    }
                )
                return job, True
            except DuplicateKeyError:
                existing = docs.find_one({'user_id': user_id, 'sha256': digest}, _PROJECTION)
                if existing:
                    return select_model(existing, embedding_provider, embedding_model)
        raise DocumentLimit('Account limit reached. Delete a document to upload another.')

    with db:
        db.execute('BEGIN IMMEDIATE')
        existing = db.execute(
            f'SELECT {_COLUMNS} FROM ingestion_jobs WHERE user_id=? AND sha256=?', (user_id, digest)
        ).fetchone()
        if existing:
            return select_model(dict(existing), embedding_provider, embedding_model)
        count = db.execute(
            'SELECT count(*) FROM uploaded_documents WHERE user_id=?', (user_id,)
        ).fetchone()[0]
        if count >= 2:
            raise DocumentLimit('Account limit reached. Delete a document to upload another.')
        cursor = db.execute(
            """INSERT INTO uploaded_documents
            (user_id, original_filename, stored_filename, file_type, pinecone_namespace)
            VALUES (?, ?, ?, ?, ?)""",
            (user_id, filename, storage_key, file_type, namespace),
        )
        job['document_id'] = cursor.lastrowid
        columns = (*FIELDS, 'content')
        placeholders = ','.join('?' for _ in columns)
        db.execute(
            f'INSERT INTO ingestion_jobs ({", ".join(columns)}) VALUES ({placeholders})',
            [*(job[field] for field in FIELDS), content],
        )
    return job, True


def get_job(job_id: str, user_id: int | None = None) -> Job | None:
    db = get_db()
    query = {'job_id': job_id}
    if user_id is not None:
        query['user_id'] = user_id
    if isinstance(db, MongoDatabase):
        return db._collection('uploaded_documents').find_one(query, _PROJECTION)
    condition = ' AND '.join(f'{key}=?' for key in query)
    row = db.execute(
        f'SELECT {_COLUMNS} FROM ingestion_jobs WHERE {condition}', tuple(query.values())
    ).fetchone()
    return dict(row) if row else None


def get_content(job_id: str) -> bytes | None:
    db = get_db()
    if isinstance(db, MongoDatabase):
        row = db._collection('uploaded_documents').find_one(
            {'job_id': job_id}, {'_id': 0, 'content': 1}
        )
    else:
        row = db.execute('SELECT content FROM ingestion_jobs WHERE job_id=?', (job_id,)).fetchone()
    return bytes(row['content']) if row else None


def list_jobs(user_id: int) -> list[Job]:
    db = get_db()
    if isinstance(db, MongoDatabase):
        return list(
            db._collection('uploaded_documents')
            .find({'user_id': user_id, 'job_id': {'$exists': True}}, _PROJECTION)
            .sort('created_at', -1)
        )
    return [
        dict(row)
        for row in db.execute(
            f'SELECT {_COLUMNS} FROM ingestion_jobs WHERE user_id=? ORDER BY created_at DESC',
            (user_id,),
        )
    ]


def _candidates(phases: tuple[str, ...], now: float, limit: int = 32) -> list[Job]:
    db = get_db()
    if isinstance(db, MongoDatabase):
        cursor = db._collection('uploaded_documents').find(
            {'phase': {'$in': phases}, 'lease_until': {'$lte': now}}, _PROJECTION
        )
        return list(cursor.sort([('lease_until', 1), ('created_at', 1)]).limit(limit))
    placeholders = ','.join('?' for _ in phases)
    return [
        dict(row)
        for row in db.execute(
            f"""SELECT {_COLUMNS} FROM ingestion_jobs WHERE phase IN ({placeholders})
            AND lease_until<=? ORDER BY lease_until, created_at LIMIT ?""",
            (*phases, now, limit),
        )
    ]


def _change(job: Job, *, before_expiry: bool = False, **changes: Any) -> Job | None:
    """Fence every transition against the exact revision read, including heartbeats."""
    db = get_db()
    changes['updated_at'] = time.time()
    changes['revision'] = job['revision'] + 1
    if isinstance(db, MongoDatabase):
        selector = {'job_id': job['job_id'], 'revision': job['revision']}
        if before_expiry:
            selector['$expr'] = {'$gt': ['$lease_until', {'$divide': [{'$toLong': '$$NOW'}, 1000]}]}
        result = db._collection('uploaded_documents').update_one(selector, {'$set': changes})
        changed = result.modified_count
    else:
        assignments = ','.join(f'{key}=?' for key in changes)
        with db:
            condition = 'job_id=? AND revision=?'
            if before_expiry:
                condition += " AND lease_until > (julianday('now')-2440587.5)*86400.0"
            result = db.execute(
                f'UPDATE ingestion_jobs SET {assignments} WHERE {condition}',
                (*changes.values(), job['job_id'], job['revision']),
            )
            changed = result.rowcount
            if changed and 'chunk_count' in changes:
                db.execute(
                    'UPDATE uploaded_documents SET chunk_count=?, pinecone_namespace=? WHERE id=? AND user_id=?',
                    (
                        changes['chunk_count'],
                        changes.get('pinecone_namespace', job['pinecone_namespace']),
                        job['document_id'],
                        job['user_id'],
                    ),
                )
    return {**job, **changes} if changed else None


def _delay(attempts: int) -> float:
    return min(300, 2 ** min(8, max(0, attempts - 1)))


def take_work(lease_seconds: float) -> Job | None:
    now = time.time()
    # Accept queued records from the previous worker during upgrades.
    for job in _candidates(('SCHEDULED', 'OUTBOX'), now):
        updated = _change(
            job,
            phase='RUNNING',
            status='EXTRACTING',
            worker_token=str(uuid4()),
            attempt_count=job['attempt_count'] + 1,
            started_at=job['started_at'] or now,
            lease_until=now + lease_seconds,
        )
        if updated:
            return updated
    return None


def _worker_update(job_id: str, token: str, operation) -> bool:
    # A heartbeat racing a stage update may win the CAS. Read again and check
    # its owner before retrying; stale workers never acquire a new lease here.
    for _ in range(4):
        job = get_job(job_id)
        if not job or job['phase'] != 'RUNNING' or not token or job['worker_token'] != token:
            return False
        if job['lease_until'] <= time.time():
            return False
        if operation(job):
            return True
    return False


def renew_work(job_id: str, worker_token: str, lease_seconds: float) -> bool:
    return _worker_update(
        job_id,
        worker_token,
        lambda job: _change(job, before_expiry=True, lease_until=time.time() + lease_seconds),
    )


def stage(job_id: str, token: str, status: str, lease_seconds: float) -> bool:
    if status not in _STAGES:
        raise ValueError('Invalid processing stage.')

    def advance(job: Job):
        # Batch processing can interleave embedding and indexing.
        furthest = _STAGES[max(_STAGES.index(job['status']), _STAGES.index(status))]
        return _change(
            job, before_expiry=True, status=furthest, lease_until=time.time() + lease_seconds
        )

    return _worker_update(job_id, token, advance)


def _requeue(job: Job, delay: float, **extra: Any) -> Job | None:
    return _change(
        job,
        phase='SCHEDULED',
        status='QUEUED',
        execution_id=None,
        worker_token=None,
        lease_until=time.time() + delay,
        result_status=None,
        result_chunks=0,
        error_code=None,
        error_message=None,
        completed_at=None,
        **extra,
    )


def finish(
    job_id: str,
    token: str,
    chunk_count: int = 0,
    error_code: str | None = None,
    error_message: str | None = None,
    *,
    retryable: bool = False,
    max_attempts: int = 3,
    retry_after: float = 0,
) -> bool:
    if not error_code and chunk_count < 1:
        raise ValueError('Indexed documents require one or more chunks.')

    def complete(job: Job):
        if error_code and retryable and job['attempt_count'] < max_attempts:
            return _requeue(job, max(_delay(job['attempt_count']), retry_after), before_expiry=True)
        outcome = 'FAILED' if error_code else 'READY'
        # A failed replacement must never withdraw the last complete version.
        published = job['pinecone_namespace']
        target = target_namespace(job)
        cleanup = None
        if target != published:
            cleanup = target if error_code else published
        count = job['chunk_count'] if error_code else chunk_count
        return _change(
            job,
            before_expiry=True,
            phase='DONE',
            status=outcome,
            chunk_count=count,
            pinecone_namespace=published if error_code else target,
            cleanup_namespace=cleanup,
            result_status=outcome,
            result_chunks=0 if error_code else count,
            error_code=error_code,
            error_message=error_message,
            worker_token=None,
            lease_until=0,
            completed_at=time.time(),
        )

    return _worker_update(job_id, token, complete)


def recover(max_attempts: int) -> int:
    # Older installations can have a recorded result or an expired dispatch.
    recovered = 0
    for job in _candidates(('DISPATCHED', 'CLAIMED', 'RUNNING', 'RESULT'), time.time()):
        if job['phase'] == 'RESULT' and job['result_status'] in ('READY', 'FAILED'):
            changed = _change(
                job,
                phase='DONE',
                status=job['result_status'],
                chunk_count=job['result_chunks'],
                completed_at=time.time(),
                lease_until=0,
            )
        elif job['attempt_count'] >= max_attempts:
            changed = _change(
                job,
                phase='DONE',
                status='FAILED',
                result_status='FAILED',
                cleanup_namespace=target_namespace(job)
                if target_namespace(job) != job['pinecone_namespace']
                else None,
                error_code='processing_timeout',
                error_message='Processing timed out. Retry this document.',
                worker_token=None,
                lease_until=0,
                completed_at=time.time(),
            )
        else:
            changed = _requeue(job, _delay(job['attempt_count']))
        recovered += bool(changed)
    return recovered


def retry_job(job_id: str, user_id: int) -> Job | None:
    job = get_job(job_id, user_id)
    if (
        not job
        or job.get('cleanup_namespace')
        or job['phase'] != 'DONE'
        or job['status'] != 'FAILED'
    ):
        return None
    return _requeue(job, 0, request_id=str(uuid4()), attempt_count=0, delivery_attempts=0)


def begin_delete(document_id: int, user_id: int) -> bool:
    for job in list_jobs(user_id):
        if job['document_id'] != document_id:
            continue
        if job['phase'] == 'DELETING':
            return True
        if job['phase'] in ('RUNNING', 'CLEANING'):
            return False
        return bool(
            _change(
                job,
                phase='DELETING',
                status='FAILED',
                chunk_count=0,
                worker_token=None,
                error_code='deleting',
                error_message='Deletion in progress. Retry deletion if interrupted.',
            )
        )
    return True  # legacy documents have no worker or lease


def allow_mutation(user_id: int, limit: int, window: int = 60) -> bool:
    """Fixed window shared between processes, storing only one counter per user."""
    db = get_db()
    start = int(time.time()) // window * window
    if isinstance(db, MongoDatabase):
        from pymongo import ReturnDocument

        counters = db._collection('ingestion_rate_limits')
        row = counters.find_one_and_update(
            {'_id': user_id},
            [
                {
                    '$set': {
                        'hits': {
                            '$cond': [{'$eq': ['$window_start', start]}, {'$add': ['$hits', 1]}, 1]
                        },
                        'window_start': start,
                    }
                }
            ],
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
        return row['hits'] <= limit
    with db:
        db.execute(
            """INSERT INTO ingestion_rate_limits (user_id, window_start, hits) VALUES (?, ?, 1)
            ON CONFLICT(user_id) DO UPDATE SET hits=CASE WHEN window_start=excluded.window_start
            THEN hits+1 ELSE 1 END, window_start=excluded.window_start""",
            (user_id, start),
        )
        hits = db.execute(
            'SELECT hits FROM ingestion_rate_limits WHERE user_id=?', (user_id,)
        ).fetchone()[0]
    return hits <= limit


def pending_cleanup(now: float):
    db = get_db()
    if isinstance(db, MongoDatabase):
        return list(
            db._collection('uploaded_documents')
            .find(
                {
                    'phase': {'$in': ['DONE', 'CLEANING']},
                    'cleanup_namespace': {'$ne': None},
                    'lease_until': {'$lte': now},
                },
                _PROJECTION,
            )
            .limit(16)
        )
    return [
        dict(row)
        for row in db.execute(
            f"SELECT {_COLUMNS} FROM ingestion_jobs WHERE phase IN ('DONE','CLEANING') AND cleanup_namespace IS NOT NULL AND lease_until<=? LIMIT 16",
            (now,),
        )
    ]


def clean_index(job: Job, remove) -> bool:
    # Fence each deletion against reindexing back to the same namespace.
    if (
        not job.get('cleanup_namespace')
        or job['phase'] not in ('DONE', 'CLEANING')
        or job['lease_until'] > time.time()
    ):
        return False
    claimed = _change(job, phase='CLEANING', lease_until=time.time() + 120)
    if not claimed:
        return False
    try:
        remove(job['user_id'], job['document_id'], namespace=job['cleanup_namespace'])
    except ValueError:
        _change(claimed, phase='DONE', lease_until=time.time() + 30)
        return False
    return bool(_change(claimed, phase='DONE', lease_until=0, cleanup_namespace=None))
