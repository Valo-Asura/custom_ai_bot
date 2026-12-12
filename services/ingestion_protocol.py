"""Validation and public fields for background uploads."""


def validate_config(config):
    if not config['BACKGROUND_INGESTION']:
        return
    if config['SECRET_KEY'] in ('dev-secret-key-change-me', 'super_secret_dev_key') or len(config['SECRET_KEY']) < 32:
        raise ValueError('Set a strong APP_SECRET_KEY before enabling background ingestion.')
    if config['IS_VERCEL'] and not config['MONGODB_URI']:
        raise ValueError('On Vercel ingestion requires durable MongoDB and a separately hosted worker.')
    if not (1 <= config['INGESTION_MAX_CONCURRENCY'] <= 32 and 0 <= config['INGESTION_MAX_RETRIES'] <= 10
            and 0 < config['INGESTION_POLL_INTERVAL'] < config['INGESTION_LEASE_SECONDS'] / 2
            and config['INGESTION_LEASE_SECONDS'] > 0
            and config['INGESTION_JOB_TIMEOUT'] > 0 and config['INGESTION_MUTATIONS_PER_MINUTE'] > 0
            and 1 <= config['EMBEDDING_BATCH_SIZE'] <= 96 and 1 <= config['VECTOR_UPSERT_BATCH_SIZE'] <= 100
            and 0 < config['MAX_CONTENT_LENGTH_MB'] <= 12):
        raise ValueError('Invalid ingestion limits, batch size or timeout (maximum document size is 12 MiB).')


def public_job(job):
    return {k: job.get(k) for k in ('job_id', 'document_id', 'filename', 'file_type', 'status',
            'attempt_count', 'chunk_count', 'error_code', 'error_message', 'created_at',
            'updated_at', 'started_at', 'completed_at', 'request_id')}
