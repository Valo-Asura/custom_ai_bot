"""Durable, compare-and-swap ingestion jobs for SQLite and MongoDB.

With MongoDB the workflow and original bytes live in the uploaded document.
This keeps admission and publication atomic on standalone MongoDB as well as Atlas.
With SQLite the same guarantees come from transactions and cascading foreign keys.
"""
from __future__ import annotations

import hashlib
import time
from typing import Any
from uuid import uuid4

from pymongo.errors import DuplicateKeyError

from database.db import MongoDatabase, _now_timestamp, get_db

Job = dict[str, Any]
FIELDS = (
    'job_id', 'document_id', 'user_id', 'bot_id', 'filename', 'file_type', 'mime_type',
    'sha256', 'size_bytes', 'pinecone_namespace', 'request_id', 'embedding_provider',
    'embedding_model', 'status', 'phase', 'revision', 'attempt_count', 'delivery_attempts',
    'execution_id', 'worker_token', 'lease_until', 'result_status', 'result_chunks',
    'chunk_count', 'error_code', 'error_message', 'created_at', 'updated_at',
    'started_at', 'completed_at',
)
_COLUMNS = ', '.join(FIELDS)
_PROJECTION = {'_id': 0, **dict.fromkeys(FIELDS, 1)}
_STAGES = ('EXTRACTING', 'CHUNKING', 'EMBEDDING', 'INDEXING')


class DocumentLimit(ValueError):
    pass


def ensure_mongo_indexes(db: MongoDatabase) -> None:
    documents = db._collection('uploaded_documents')
    # Partial indexes also allow existing, unmodified legacy records.
    for keys in ([('job_id', 1)], [('user_id', 1), ('sha256', 1)],
                 [('user_id', 1), ('ingestion_slot', 1)]):
        documents.create_index(keys, unique=True, partialFilterExpression={'job_id': {'$exists': True}})
    documents.create_index([('phase', 1), ('lease_until', 1), ('created_at', 1)],
                           partialFilterExpression={'job_id': {'$exists': True}})


def create_job(user_id: int, filename: str, file_type: str, mime_type: str, content: bytes,
               embedding_provider: str, embedding_model: str) -> tuple[Job, bool]:
    from services.pinecone_service import model_namespace

    db = get_db()
    now = time.time()
    job_id = str(uuid4())
    digest = hashlib.sha256(content).hexdigest()
    namespace = model_namespace(user_id, embedding_provider, embedding_model)
    job = dict(job_id=job_id, user_id=user_id, bot_id=user_id, filename=filename,
               file_type=file_type, mime_type=mime_type, sha256=digest, size_bytes=len(content),
               pinecone_namespace=namespace, request_id=str(uuid4()), embedding_provider=embedding_provider,
               embedding_model=embedding_model, status='QUEUED', phase='OUTBOX', revision=0,
               attempt_count=0, delivery_attempts=0, execution_id=None, worker_token=None,
               lease_until=0, result_status=None, result_chunks=0, chunk_count=0, error_code=None,
               error_message=None, created_at=now, updated_at=now, started_at=None, completed_at=None)
    # This is an opaque storage key, never a path supplied by the client.
    storage_key = f'{job_id}.{file_type}'
    if isinstance(db, MongoDatabase):
        docs = db._collection('uploaded_documents')
        existing = docs.find_one({'user_id': user_id, 'sha256': digest}, _PROJECTION)
        if existing:
            return existing, False
        # Each unique slot reserves one of the account's two document places.
        # Concurrent admissions contend on the indexed insert, including equal hashes.
        legacy_count = docs.count_documents({'user_id': user_id, 'job_id': {'$exists': False}})
        document_id = db._next_sequence('uploaded_documents')
        job['document_id'] = document_id
        for slot in range(max(0, 2 - legacy_count)):
            try:
                docs.insert_one({**job, 'id': document_id, 'content': content,
                                 'original_filename': filename, 'stored_filename': storage_key,
                                 'uploaded_at': _now_timestamp(), 'ingestion_slot': slot})
                return job, True
            except DuplicateKeyError:
                existing = docs.find_one({'user_id': user_id, 'sha256': digest}, _PROJECTION)
                if existing:
                    return existing, False
        raise DocumentLimit('Account limit reached. Delete a document to upload another.')

    with db:
        db.execute('BEGIN IMMEDIATE')
        existing = db.execute(f'SELECT {_COLUMNS} FROM ingestion_jobs WHERE user_id=? AND sha256=?',
                              (user_id, digest)).fetchone()
        if existing:
            return dict(existing), False
        count = db.execute('SELECT count(*) FROM uploaded_documents WHERE user_id=?', (user_id,)).fetchone()[0]
        if count >= 2:
            raise DocumentLimit('Account limit reached. Delete a document to upload another.')
        cursor = db.execute('''INSERT INTO uploaded_documents
            (user_id, original_filename, stored_filename, file_type, pinecone_namespace)
            VALUES (?, ?, ?, ?, ?)''', (user_id, filename, storage_key, file_type, namespace))
        job['document_id'] = cursor.lastrowid
        columns = (*FIELDS, 'content')
        placeholders = ','.join('?' for _ in columns)
        db.execute(f"INSERT INTO ingestion_jobs ({', '.join(columns)}) VALUES ({placeholders})",
                   [*(job[field] for field in FIELDS), content])
    return job, True


def get_job(job_id: str, user_id: int | None = None) -> Job | None:
    db = get_db()
    query = {'job_id': job_id}
    if user_id is not None:
        query['user_id'] = user_id
    if isinstance(db, MongoDatabase):
        return db._collection('uploaded_documents').find_one(query, _PROJECTION)
    condition = ' AND '.join(f'{key}=?' for key in query)
    row = db.execute(f'SELECT {_COLUMNS} FROM ingestion_jobs WHERE {condition}', tuple(query.values())).fetchone()
    return dict(row) if row else None


def get_content(job_id: str) -> bytes | None:
    db = get_db()
    if isinstance(db, MongoDatabase):
        row = db._collection('uploaded_documents').find_one({'job_id': job_id}, {'_id': 0, 'content': 1})
    else:
        row = db.execute('SELECT content FROM ingestion_jobs WHERE job_id=?', (job_id,)).fetchone()
    return bytes(row['content']) if row else None


def list_jobs(user_id: int) -> list[Job]:
    db = get_db()
    if isinstance(db, MongoDatabase):
        return list(db._collection('uploaded_documents').find(
            {'user_id': user_id, 'job_id': {'$exists': True}}, _PROJECTION).sort('created_at', -1))
    return [dict(row) for row in db.execute(
        f'SELECT {_COLUMNS} FROM ingestion_jobs WHERE user_id=? ORDER BY created_at DESC', (user_id,))]


def _candidates(phases: tuple[str, ...], now: float, limit: int = 32) -> list[Job]:
    db = get_db()
    if isinstance(db, MongoDatabase):
        cursor = db._collection('uploaded_documents').find(
            {'phase': {'$in': phases}, 'lease_until': {'$lte': now}}, _PROJECTION)
        return list(cursor.sort([('lease_until', 1), ('created_at', 1)]).limit(limit))
    placeholders = ','.join('?' for _ in phases)
    return [dict(row) for row in db.execute(
        f'''SELECT {_COLUMNS} FROM ingestion_jobs WHERE phase IN ({placeholders})
            AND lease_until<=? ORDER BY lease_until, created_at LIMIT ?''', (*phases, now, limit))]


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
            result = db.execute(f'UPDATE ingestion_jobs SET {assignments} WHERE {condition}',
                                (*changes.values(), job['job_id'], job['revision']))
            changed = result.rowcount
            if changed and 'chunk_count' in changes:
                db.execute('UPDATE uploaded_documents SET chunk_count=? WHERE id=? AND user_id=?',
                           (changes['chunk_count'], job['document_id'], job['user_id']))
    return {**job, **changes} if changed else None


def _delay(attempts: int) -> float:
    return min(300, 2 ** min(8, max(0, attempts - 1)))


def reserve_delivery(max_attempts: int, lease_seconds: float) -> Job | None:
    now = time.time()
    for job in _candidates(('OUTBOX',), now):
        if job['delivery_attempts'] >= max_attempts:
            _fail_timeout(job)
            continue
        updated = _change(job, phase='DISPATCHED', lease_until=now + lease_seconds,
                          delivery_attempts=job['delivery_attempts'] + 1)
        if updated:
            return updated
    return None


def claim(job_id: str, execution_id: str, lease_seconds: float, *,
          request_id: str | None = None) -> Job | None:
    job = get_job(job_id)
    if not job or not execution_id or (request_id is not None and job['request_id'] != request_id):
        return None
    if job['phase'] != 'DISPATCHED':
        if job['execution_id'] == execution_id and job['phase'] in ('CLAIMED', 'SCHEDULED', 'RUNNING', 'RESULT', 'DONE'):
            if job['phase'] in ('DONE', 'SCHEDULED') or job['lease_until'] > time.time():
                return job
        return None
    if job['lease_until'] <= time.time():
        return None
    return _change(job, before_expiry=True, phase='CLAIMED', attempt_count=job['attempt_count'] + 1,
                   execution_id=execution_id, lease_until=time.time() + lease_seconds)


def request_processing(job_id: str, execution_id: str) -> bool:
    job = get_job(job_id)
    if not job or not execution_id or job['execution_id'] != execution_id:
        return False
    if job['phase'] == 'CLAIMED' and job['lease_until'] > time.time():
        return bool(_change(job, before_expiry=True, phase='SCHEDULED', lease_until=0))
    return job['phase'] in ('DONE', 'SCHEDULED') or (
        job['phase'] in ('RUNNING', 'RESULT') and job['lease_until'] > time.time())


def take_work(lease_seconds: float) -> Job | None:
    now = time.time()
    for job in _candidates(('SCHEDULED',), now):
        updated = _change(job, phase='RUNNING', status='EXTRACTING', worker_token=str(uuid4()),
                          started_at=job['started_at'] or now, lease_until=now + lease_seconds)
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
    return _worker_update(job_id, worker_token,
                          lambda job: _change(job, before_expiry=True, lease_until=time.time() + lease_seconds))


def stage(job_id: str, token: str, status: str, lease_seconds: float) -> bool:
    if status not in _STAGES:
        raise ValueError('Invalid processing stage.')
    def advance(job: Job):
        # Batch processing can interleave embedding and indexing.
        furthest = _STAGES[max(_STAGES.index(job['status']), _STAGES.index(status))]
        return _change(job, before_expiry=True, status=furthest, lease_until=time.time() + lease_seconds)
    return _worker_update(job_id, token, advance)


def _requeue(job: Job, delay: float, **extra: Any) -> Job | None:
    return _change(job, phase='OUTBOX', status='QUEUED', execution_id=None, worker_token=None,
                   lease_until=time.time() + delay, result_status=None, result_chunks=0,
                   error_code=None, error_message=None, completed_at=None, **extra)


def finish(job_id: str, token: str, chunk_count: int = 0, error_code: str | None = None,
           error_message: str | None = None, *, retryable: bool = False, max_attempts: int = 3,
           lease_seconds: float = 60, retry_after: float = 0) -> bool:
    if not error_code and chunk_count < 1:
        raise ValueError('Indexed documents require one or more chunks.')
    def complete(job: Job):
        if error_code and retryable and max(job['attempt_count'], job['delivery_attempts']) < max_attempts:
            return _requeue(job, max(_delay(job['attempt_count']), retry_after), before_expiry=True)
        return _change(job, before_expiry=True, phase='RESULT', result_status='FAILED' if error_code else 'READY',
                       result_chunks=0 if error_code else chunk_count, error_code=error_code,
                       error_message=error_message, worker_token=None, lease_until=time.time() + lease_seconds)
    return _worker_update(job_id, token, complete)


def _publish(job: Job, *, before_expiry: bool = False) -> bool:
    return bool(_change(job, before_expiry=before_expiry, phase='DONE', status=job['result_status'], chunk_count=job['result_chunks'],
                        completed_at=time.time(), lease_until=0))


def callback(job_id: str, execution_id: str, status: str) -> bool:
    job = get_job(job_id)
    if not job or not execution_id or job['execution_id'] != execution_id or status not in ('READY', 'FAILED'):
        return False
    if job['phase'] == 'RESULT' and job['result_status'] == status and job['lease_until'] > time.time():
        if _publish(job, before_expiry=True):
            return True
        job = get_job(job_id)
    return bool(job and job['execution_id'] == execution_id and job['phase'] == 'DONE' and job['status'] == status)


def _fail_timeout(job: Job) -> Job | None:
    return _change(job, phase='DONE', status='FAILED', result_status='FAILED',
                   error_code='workflow_timeout', error_message='Processing timed out. Retry this document.',
                   worker_token=None, lease_until=0, completed_at=time.time())


def reserve_result_report(lease_seconds: float, min_age: float) -> Job | None:
    now = time.time()
    for job in _candidates(('RESULT',), now + lease_seconds):
        if job['lease_until'] > now and job['updated_at'] <= now - min_age:
            # Bump the revision and timestamp so other dispatchers cannot report
            # the same result concurrently or spin on a failed delivery.
            updated = _change(job, before_expiry=True)
            if updated:
                return updated
    return None


def recover(max_attempts: int, *, publish_results: bool = True) -> int:
    now = time.time()
    recovered = 0
    for job in _candidates(('DISPATCHED', 'CLAIMED', 'RUNNING', 'RESULT'), now):
        if job['phase'] == 'RESULT':
            changed = _publish(job) if publish_results else _fail_timeout(job)
        elif max(job['attempt_count'], job['delivery_attempts']) >= max_attempts:
            changed = _fail_timeout(job)
        else:
            changed = _requeue(job, _delay(job['delivery_attempts']))
        recovered += bool(changed)
    return recovered


def retry_job(job_id: str, user_id: int) -> Job | None:
    job = get_job(job_id, user_id)
    if not job or job['phase'] != 'DONE' or job['status'] != 'FAILED':
        return None
    return _requeue(job, 0, request_id=str(uuid4()), attempt_count=0, delivery_attempts=0)


def begin_delete(document_id: int, user_id: int) -> bool:
    for job in list_jobs(user_id):
        if job['document_id'] != document_id:
            continue
        if job['phase'] == 'DELETING':
            return True
        if job['phase'] == 'RUNNING':
            return False
        return bool(_change(job, phase='DELETING', status='FAILED', chunk_count=0, worker_token=None,
                            error_code='deleting', error_message='Deletion in progress. Retry deletion if interrupted.'))
    return True  # legacy documents have no worker or lease


def allow_mutation(user_id: int, limit: int, window: int = 60) -> bool:
    """Fixed window shared between processes, storing only one counter per user."""
    db = get_db()
    start = int(time.time()) // window * window
    if isinstance(db, MongoDatabase):
        from pymongo import ReturnDocument
        counters = db._collection('ingestion_rate_limits')
        row = counters.find_one_and_update(
            {'_id': user_id}, [{'$set': {
                'hits': {'$cond': [{'$eq': ['$window_start', start]}, {'$add': ['$hits', 1]}, 1]},
                'window_start': start,
            }}], upsert=True, return_document=ReturnDocument.AFTER)
        return row['hits'] <= limit
    with db:
        db.execute('''INSERT INTO ingestion_rate_limits (user_id, window_start, hits) VALUES (?, ?, 1)
            ON CONFLICT(user_id) DO UPDATE SET hits=CASE WHEN window_start=excluded.window_start
            THEN hits+1 ELSE 1 END, window_start=excluded.window_start''', (user_id, start))
        hits = db.execute('SELECT hits FROM ingestion_rate_limits WHERE user_id=?', (user_id,)).fetchone()[0]
    return hits <= limit
