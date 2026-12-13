"""Supervised CLI process. Web requests never start background threads."""

from __future__ import annotations

import asyncio
import logging
import threading
import time

from backend.config import load_settings
from backend.database.connection import database_scope, init_db
from backend.features.documents import jobs as store
from backend.features.documents.indexing import process_job
from backend.features.documents.monitoring import heartbeat
from backend.features.documents.uploads import ProcessingError
from backend.models.vectors import delete_document_vectors

logger = logging.getLogger(__name__)


class LeaseLost(Exception):
    pass


def in_database_scope(config, fn, *args, **kwargs):
    with database_scope(config):
        return fn(*args, **kwargs)


async def call(config, fn, *args, **kwargs):
    return await asyncio.to_thread(in_database_scope, config, fn, *args, **kwargs)


async def process_once(config):
    lease = config['INGESTION_LEASE_SECONDS']
    job = await call(config, store.take_work, lease)
    if not job:
        return False
    job_id, token = job['job_id'], job['worker_token']
    cancelled = threading.Event()
    deadline = time.monotonic() + config['INGESTION_JOB_TIMEOUT']

    def run():
        def stage(name):
            if time.monotonic() >= deadline:
                raise TimeoutError()
            if cancelled.is_set() or not store.stage(job_id, token, name, lease):
                raise LeaseLost()

        content = store.get_content(job_id)
        if content is None:
            raise LeaseLost()
        return process_job(job, content, stage)

    started = time.monotonic()
    task = asyncio.create_task(call(config, run))
    result = {}
    try:
        while not task.done():
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise TimeoutError()
            done, _ = await asyncio.wait({task}, timeout=min(lease / 3, remaining))
            if not done and not await call(config, store.renew_work, job_id, token, lease):
                raise LeaseLost()
        result['chunk_count'] = task.result()
    except LeaseLost:
        logger.warning('ingestion_lease_lost job_id=%s request_id=%s', job_id, job['request_id'])
        return True
    except TimeoutError:
        result = dict(
            error_code='processing_timeout',
            error_message='Document processing timed out.',
            retryable=True,
        )
    except ProcessingError as exc:
        result = dict(
            error_code=exc.code,
            error_message=exc.message,
            retryable=exc.retryable,
            retry_after=exc.retry_after,
        )
    except Exception:
        result = dict(
            error_code='processing_error', error_message='Unable to process this document.'
        )
    finally:
        cancelled.set()
        # A blocking provider call may already be in flight. Keep the slot occupied
        # until it returns so timeout handling never creates unbounded workers.
        if not task.done():
            await asyncio.gather(task, return_exceptions=True)
    accepted = await call(
        config,
        store.finish,
        job_id,
        token,
        **result,
        max_attempts=config['INGESTION_MAX_RETRIES'] + 1,
    )
    if accepted:
        await call(config, cleanup_after_attempt, job_id)
    logger.info(
        'ingestion_attempt_finished job_id=%s request_id=%s attempt=%s duration_ms=%d result=%s accepted=%s',
        job_id,
        job['request_id'],
        job['attempt_count'],
        (time.monotonic() - started) * 1000,
        result.get('error_code', 'indexed'),
        accepted,
    )
    return True


async def poll(config, operation, *args):
    while True:
        try:
            if await operation(config, *args):
                continue
        except Exception as exc:
            logger.error(
                'ingestion_poll_failed operation=%s error_type=%s',
                operation.__name__,
                type(exc).__name__,
            )
        await asyncio.sleep(config['INGESTION_POLL_INTERVAL'])


async def serve(config):
    await asyncio.gather(
        poll(config, call_recovery),
        *(poll(config, process_once) for _ in range(config['INGESTION_MAX_CONCURRENCY'])),
    )


def cleanup_after_attempt(job_id):
    job = store.get_job(job_id)
    if job and job.get('cleanup_namespace'):
        if not store.clean_index(job, delete_document_vectors):
            logger.warning('index_cleanup_pending job_id=%s', job_id)


def recover_queue(max_attempts):
    recovered = store.recover(max_attempts)
    heartbeat(recovered)
    if recovered:
        logger.info('ingestion_recovered count=%d', recovered)
    for job in store.pending_cleanup(time.time()):
        store.clean_index(job, delete_document_vectors)


async def call_recovery(config):
    await call(config, recover_queue, config['INGESTION_MAX_RETRIES'] + 1)


def main():
    config = load_settings()

    if not config['BACKGROUND_INGESTION']:
        raise SystemExit('Set BACKGROUND_INGESTION=true before starting the worker.')
    logging.basicConfig(
        level=logging.WARNING, format='%(asctime)s %(levelname)s %(name)s %(message)s'
    )
    logger.setLevel(logging.INFO)
    logging.getLogger('backend.services').setLevel(logging.INFO)
    in_database_scope(config, init_db)
    logger.info('ingestion_worker_started concurrency=%d', config['INGESTION_MAX_CONCURRENCY'])
    try:
        asyncio.run(serve(config))
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
