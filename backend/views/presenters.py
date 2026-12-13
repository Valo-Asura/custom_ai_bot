"""Allowlist record fields passed to React and the public job API."""


def public_document(document):
    return {key: document[key] for key in ('id', 'original_filename', 'file_type', 'chunk_count')}


def public_message(message):
    return {key: message[key] for key in ('id', 'role', 'content')}


def public_providers(config):
    return {
        key: config[key]
        for key in ('chat_provider', 'chat_model', 'embedding_provider', 'embedding_model')
    }


def provider_settings(config):
    return {
        **public_providers(config),
        'has_chat_api_key': bool(config.get('chat_api_key')),
        'has_embedding_api_key': bool(config.get('embedding_api_key')),
    }


def public_job(job, config=None):
    from backend.features.documents.monitoring import delayed

    incompatible = bool(
        config
        and (job['embedding_provider'], job['embedding_model'])
        != (config['embedding_provider'], config['embedding_model'])
    )
    return dict(
        delayed=delayed(job),
        needs_reindex=incompatible,
        cleanup_pending=bool(job.get('cleanup_namespace')),
        **{
            k: job.get(k)
            for k in (
                'job_id',
                'document_id',
                'filename',
                'file_type',
                'status',
                'attempt_count',
                'chunk_count',
                'error_code',
                'error_message',
                'created_at',
                'updated_at',
                'started_at',
                'completed_at',
                'request_id',
            )
        },
    )


def admin_provider(row):
    return {
        **public_providers(row),
        'email': row['email'],
        'chat_api_key_masked': row['chat_api_key_masked'],
        'embedding_api_key_masked': row['embedding_api_key_masked'],
    }


def admin_document(document):
    return {
        **public_document(document),
        'email': document['email'],
        'pinecone_namespace': document['pinecone_namespace'],
    }
