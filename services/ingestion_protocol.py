"""Private protocol between the database-backed worker, FastAPI, and n8n."""
from __future__ import annotations

import hashlib
import hmac
import json
import time
from urllib.parse import urlsplit

from runtime import settings


def validate_config(config):
    if not config['N8N_ENABLED']:
        return
    keys = [config[k] for k in ('N8N_WEBHOOK_SECRET', 'N8N_INTERNAL_SECRET', 'N8N_CALLBACK_SECRET')]
    if any(len(key) < 32 or not key.isascii() or not key.isprintable() for key in keys) or len(set(keys)) != 3:
        raise ValueError('Set three independent n8n secrets of at least 32 printable ASCII characters.')
    if config['SECRET_KEY'] in ('dev-secret-key-change-me', 'super_secret_dev_key') or len(config['SECRET_KEY']) < 32:
        raise ValueError('Set a strong APP_SECRET_KEY before enabling background ingestion.')
    url = urlsplit(config['N8N_WEBHOOK_URL'])
    local = url.hostname in ('127.0.0.1', 'localhost', '::1')
    if (not url.hostname or url.username or url.password or url.query or url.fragment or
            (url.scheme != 'https' and not (local and url.scheme == 'http'))):
        raise ValueError('N8N_WEBHOOK_URL must use HTTPS or loopback HTTP and contain no credentials or query.')
    if config['N8N_TRANSPORT'] not in ('callback', 'outbound'):
        raise ValueError('N8N_TRANSPORT must be callback or outbound.')
    if config['N8N_TRANSPORT'] == 'outbound' and url.scheme != 'https':
        raise ValueError('Outbound n8n Cloud delivery requires an HTTPS webhook.')
    if config['IS_VERCEL'] and not config['MONGODB_URI']:
        raise ValueError('On Vercel ingestion requires durable MongoDB and a separately hosted worker.')
    if not (1 <= config['INGESTION_MAX_CONCURRENCY'] <= 32 and 0 <= config['INGESTION_MAX_RETRIES'] <= 10
            and 0 < config['INGESTION_POLL_INTERVAL'] < config['INGESTION_LEASE_SECONDS'] / 2
            and 0 < config['N8N_REQUEST_TIMEOUT'] < config['INGESTION_LEASE_SECONDS']
            and config['INGESTION_JOB_TIMEOUT'] > 0 and config['INGESTION_MUTATIONS_PER_MINUTE'] > 0
            and 1 <= config['EMBEDDING_BATCH_SIZE'] <= 96 and 1 <= config['VECTOR_UPSERT_BATCH_SIZE'] <= 100
            and 0 < config['MAX_CONTENT_LENGTH_MB'] <= 12):
        raise ValueError('Invalid ingestion limits, batch size or timeout (maximum document size is 12 MiB).')


def _sign(*fields):
    data = json.dumps(fields, separators=(',', ':'), ensure_ascii=True).encode()
    return hmac.new(settings()['N8N_CALLBACK_SECRET'].encode(), data, hashlib.sha256).hexdigest()


def lease_token(job):
    return _sign('lease-v1', job['job_id'], job['request_id'], job['attempt_count'], job['execution_id'])


def webhook_payload(job):
    return {'schema_version': 1, **{key: job[key] for key in
            ('job_id', 'request_id', 'document_id', 'user_id', 'bot_id')}}


def outbound_event(job, event):
    return dict(schema_version=1, event=event, job_id=job['job_id'], request_id=job['request_id'])


def receipt(job):
    outcome = job['result_status']
    token = lease_token(job)
    timestamp = int(time.time())
    return dict(job_id=job['job_id'], lease_token=token, outcome=outcome, timestamp=timestamp,
                signature=_sign('result-v1', job['job_id'], token, outcome, timestamp))


def valid_receipt(job, data):
    timestamp = data.get('timestamp')
    outcome = data.get('outcome')
    if type(timestamp) is not int or not 0 <= time.time() - timestamp < 120 or outcome not in ('READY', 'FAILED'):
        return False
    expected = _sign('result-v1', job['job_id'], lease_token(job), outcome, timestamp)
    return equal_secret(data.get('signature'), expected)


def equal_secret(value, expected):
    return isinstance(value, str) and value.isascii() and hmac.compare_digest(value, expected)


def public_job(job):
    return {k: job.get(k) for k in ('job_id', 'document_id', 'filename', 'file_type', 'status',
            'attempt_count', 'chunk_count', 'error_code', 'error_message', 'created_at',
            'updated_at', 'started_at', 'completed_at', 'request_id')}
