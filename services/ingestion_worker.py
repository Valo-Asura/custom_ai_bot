"""Supervised CLI process. Web requests never start background threads."""
from __future__ import annotations

import asyncio
import logging
import re
import threading
import time

import httpx
from database.db import database_scope, init_db

from database import ingestion_store as store
from services.ingestion_processing import ProcessingError, process_job
from services.ingestion_protocol import outbound_event, receipt, valid_receipt, webhook_payload

logger = logging.getLogger(__name__)


class LeaseLost(Exception):
    pass


def in_app(app, fn, *args, **kwargs):
    with database_scope(app.state.settings):
        return fn(*args, **kwargs)


async def call(app, fn, *args, **kwargs):
    return await asyncio.to_thread(in_app, app, fn, *args, **kwargs)


async def post_webhook(config, client, payload):
    return await asyncio.wait_for(
        client.post(config['N8N_WEBHOOK_URL'], json=payload,
                    headers={'X-Ingestion-Webhook': config['N8N_WEBHOOK_SECRET']}),
        timeout=config['N8N_REQUEST_TIMEOUT'],
    )


def cloud_decision(response, sent, expected):
    if response.status_code != expected:
        raise ValueError('Unexpected webhook acknowledgment')
    reply = response.json()
    if not isinstance(reply, dict) or any(reply.get(key) != sent[key] for key in
                                         ('event', 'job_id', 'request_id')):
        raise ValueError('Workflow acknowledgment does not match the request')
    execution = reply.get('execution_id')
    if not isinstance(execution, str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,96}', execution):
        raise ValueError('Missing workflow execution identifier')
    return reply


async def dispatch_once(app, client):
    config = app.state.settings
    outbound = config['N8N_TRANSPORT'] == 'outbound'
    max_attempts = config['INGESTION_MAX_RETRIES'] + 1
    await call(app, store.recover, max_attempts, publish_results=not outbound)
    if outbound and await report_outbound_result(app, client):
        return True
    job = await call(app, store.reserve_delivery, max_attempts, config['INGESTION_LEASE_SECONDS'])
    if not job:
        return False
    try:
        sent = outbound_event(job, 'dispatch') if outbound else webhook_payload(job)
        response = await post_webhook(config, client, sent)
        if outbound:
            reply = cloud_decision(response, sent, 202)
            execution = reply['execution_id']
            claimed = await call(app, store.claim, job['job_id'], execution, config['INGESTION_LEASE_SECONDS'],
                                 request_id=job['request_id'])
            if claimed and await call(app, store.request_processing, job['job_id'], execution):
                logger.info('ingestion_cloud_claimed job_id=%s execution_id=%s', job['job_id'], execution)
        elif response.status_code != 202:
            raise ValueError('Unexpected webhook acknowledgment')
    except (httpx.HTTPError, ValueError, TimeoutError):
        logger.warning('ingestion_dispatch_unconfirmed job_id=%s request_id=%s delivery=%s',
                       job['job_id'], job['request_id'], job['delivery_attempts'])
    return True


async def report_outbound_result(app, client):
    config = app.state.settings
    lease = config['INGESTION_LEASE_SECONDS']
    min_age = min(10, lease / 4)
    job = await call(app, store.reserve_result_report, lease, min_age)
    if not job:
        return False
    sent = outbound_event(job, 'result')
    sent['receipt'] = await call(app, receipt, job)
    try:
        response = await post_webhook(config, client, sent)
        reply = cloud_decision(response, sent, 200)
        proof = reply.get('receipt')
        if proof != sent['receipt'] or not await call(app, valid_receipt, job, proof):
            raise ValueError('Workflow receipt does not match the result')
        if await call(app, store.callback, job['job_id'], job['execution_id'], proof['outcome']):
            logger.info('ingestion_cloud_confirmed job_id=%s outcome=%s execution_id=%s',
                        job['job_id'], proof['outcome'], reply['execution_id'])
    except (httpx.HTTPError, ValueError, TimeoutError):
        logger.warning('ingestion_cloud_result_unconfirmed job_id=%s request_id=%s', job['job_id'], job['request_id'])
    return True


async def process_once(app):
    config = app.state.settings
    lease = config['INGESTION_LEASE_SECONDS']
    job = await call(app, store.take_work, lease)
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
    task = asyncio.create_task(call(app, run))
    result = {}
    try:
        while not task.done():
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise TimeoutError()
            done, _ = await asyncio.wait({task}, timeout=min(lease / 3, remaining))
            if not done and not await call(app, store.renew_work, job_id, token, lease):
                raise LeaseLost()
        result['chunk_count'] = task.result()
    except LeaseLost:
        logger.warning('ingestion_lease_lost job_id=%s request_id=%s', job_id, job['request_id'])
        return True
    except TimeoutError:
        result = dict(error_code='processing_timeout', error_message='Document processing timed out.', retryable=True)
    except ProcessingError as exc:
        result = dict(error_code=exc.code, error_message=exc.message, retryable=exc.retryable, retry_after=exc.retry_after)
    except Exception:
        result = dict(error_code='processing_error', error_message='Unable to process this document.')
    finally:
        cancelled.set()
        # A blocking provider call may already be in flight. Keep the slot occupied
        # until it returns so timeout handling never creates unbounded workers.
        if not task.done():
            await asyncio.gather(task, return_exceptions=True)
    accepted = await call(app, store.finish, job_id, token, **result,
                          max_attempts=config['INGESTION_MAX_RETRIES'] + 1, lease_seconds=lease)
    logger.info('ingestion_attempt_finished job_id=%s request_id=%s attempt=%s duration_ms=%d result=%s accepted=%s',
                    job_id, job['request_id'], job['attempt_count'], (time.monotonic()-started)*1000,
                    result.get('error_code', 'indexed'), accepted)
    return True


async def poll(app, operation, *args):
    while True:
        try:
            if await operation(app, *args):
                continue
        except Exception as exc:
            logger.error('ingestion_poll_failed operation=%s error_type=%s', operation.__name__, type(exc).__name__)
        await asyncio.sleep(app.state.settings['INGESTION_POLL_INTERVAL'])


async def serve(app):
    async with httpx.AsyncClient(timeout=app.state.settings['N8N_REQUEST_TIMEOUT'], follow_redirects=False) as client:
        await asyncio.gather(poll(app, dispatch_once, client), *(
            poll(app, process_once) for _ in range(app.state.settings['INGESTION_MAX_CONCURRENCY'])))


def main():
    from app import app

    if not app.state.settings['N8N_ENABLED']:
        raise SystemExit('Set N8N_ENABLED=true and configure the webhook before starting the worker.')
    logging.basicConfig(level=logging.WARNING, format='%(asctime)s %(levelname)s %(name)s %(message)s')
    logger.setLevel(logging.INFO)
    in_app(app, init_db)
    logger.info('ingestion_worker_started concurrency=%d', app.state.settings['INGESTION_MAX_CONCURRENCY'])
    try:
        asyncio.run(serve(app))
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
