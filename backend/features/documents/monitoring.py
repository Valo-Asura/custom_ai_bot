"""Record worker activity and report queue delays independently of web liveness."""

from time import time

from backend.database.connection import get_db
from backend.database.mongo_adapter import MongoDatabase
from backend.runtime import settings


def heartbeat(recovered=0):
    db = get_db()
    now = time()
    if isinstance(db, MongoDatabase):
        db._collection('worker_health').update_one(
            {'_id': 1}, {'$max': {'heartbeat': now}, '$inc': {'recovered': recovered}}, upsert=True
        )
    else:
        with db:
            db.execute(
                """INSERT INTO worker_health(id, heartbeat, recovered) VALUES (1,?,?)
                ON CONFLICT(id) DO UPDATE SET heartbeat=max(heartbeat, excluded.heartbeat),
                recovered=recovered+excluded.recovered""",
                (now, recovered),
            )


def delayed(job):
    now = time()
    if job['phase'] in ('SCHEDULED', 'OUTBOX'):
        return (
            now - max(job['updated_at'], job['lease_until']) > settings()['INGESTION_STALL_SECONDS']
        )
    return job['phase'] == 'RUNNING' and job['lease_until'] < now


def worker_health():
    if not settings()['BACKGROUND_INGESTION']:
        return {'status': 'disabled', 'message': 'Synchronous processing'}
    now = time()
    db = get_db()
    if isinstance(db, MongoDatabase):
        state = db._collection('worker_health').find_one({'_id': 1})
        docs = db._collection('uploaded_documents')
        oldest = docs.find_one(
            {'phase': {'$in': ['SCHEDULED', 'OUTBOX']}, 'lease_until': {'$lte': now}},
            {'updated_at': 1, 'lease_until': 1},
            sort=[('updated_at', 1)],
        )
        expired = docs.count_documents({'phase': 'RUNNING', 'lease_until': {'$lte': now}})
    else:
        state = db.execute('SELECT * FROM worker_health WHERE id=1').fetchone()
        oldest = db.execute(
            """SELECT updated_at,lease_until FROM ingestion_jobs
            WHERE phase IN ('SCHEDULED','OUTBOX') AND lease_until<=? ORDER BY updated_at LIMIT 1""",
            (now,),
        ).fetchone()
        expired = db.execute(
            "SELECT count(*) FROM ingestion_jobs WHERE phase='RUNNING' AND lease_until<=?", (now,)
        ).fetchone()[0]
    age = max(0, int(now - state['heartbeat'])) if state else None
    wait = max(0, int(now - max(oldest['updated_at'], oldest['lease_until']))) if oldest else 0
    threshold = settings()['INGESTION_STALL_SECONDS']
    if age is None or age > threshold:
        problem = 'Worker heartbeat missing or overdue'
    elif wait > threshold or expired:
        problem = 'Document processing delayed'
    else:
        problem = None
    return {
        'status': 'degraded' if problem else 'ok',
        'message': problem or 'Worker active',
        'heartbeat_age_seconds': age,
        'oldest_queue_seconds': wait,
        'expired_leases': expired,
        'recovered': state['recovered'] if state else 0,
    }
