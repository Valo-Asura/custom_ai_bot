"""Upload validation and bounded, replayable Python processing for ingestion jobs."""

from __future__ import annotations

import logging
from collections.abc import Callable
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from hashlib import sha256
from io import BytesIO
from time import perf_counter
from typing import Any

import requests
from starlette.datastructures import UploadFile

from backend.features.documents import jobs
from backend.features.documents.chunking import split_text
from backend.features.documents.uploads import ProcessingError, extract_stream, read_upload
from backend.models.providers import get_provider_config
from backend.models.vectors import indexed_batch_matches, model_namespace, upsert_vectors
from backend.runtime import settings
from backend.services.embeddings import embed_texts

log = logging.getLogger(__name__)


def enqueue_upload(user_id: int, uploaded: object) -> tuple[jobs.Job, bool]:
    if not isinstance(uploaded, UploadFile):
        raise ValueError('Choose a PDF, DOCX or TXT file.')
    filename, mime, content = read_upload(uploaded)
    config = get_provider_config(user_id)
    return jobs.create_job(
        user_id,
        filename,
        filename.rsplit('.', 1)[1].lower(),
        mime,
        content,
        config['embedding_provider'],
        config['embedding_model'],
    )


def _remote_error(exc: Exception, stage: str) -> ProcessingError:
    # Provider wrappers may retain the original HTTP exception as their cause.
    current: BaseException | None = exc
    transient = False
    retry_after = 0.0
    http_status = None
    while current is not None:
        status = getattr(current, 'status', None) or getattr(current, 'status_code', None)
        response = getattr(current, 'response', None)
        status = status or getattr(response, 'status_code', None)
        if isinstance(status, int):
            http_status = status
        if isinstance(status, int) and (status in {408, 409, 425, 429} or status >= 500):
            transient = True
            header = (
                getattr(response, 'headers', {}).get('Retry-After')
                if response is not None
                else None
            )
            if header:
                try:
                    delay = (
                        float(header)
                        if header.isnumeric()
                        else (
                            parsedate_to_datetime(header) - datetime.now(timezone.utc)
                        ).total_seconds()
                    )
                    retry_after = max(retry_after, min(300.0, delay))
                except (ValueError, TypeError, OverflowError):
                    pass
        if isinstance(
            current, (requests.Timeout, requests.ConnectionError, ConnectionError, TimeoutError)
        ):
            transient = True
        current = current.__cause__
    log.warning(
        'ingestion_provider_error stage=%s status=%s retryable=%s', stage, http_status, transient
    )
    message = (
        'The embedding service could not generate vectors. Check the provider settings and retry.'
        if stage == 'embedding'
        else 'The vector index could not save this document. Check the index settings and retry.'
    )
    return ProcessingError(f'{stage}_failed', message, transient, retry_after)


def process_job(job: dict[str, Any], data: bytes, stage: Callable[[str], None]) -> int:
    if sha256(data).hexdigest() != job['sha256']:
        raise ProcessingError(
            'checksum_mismatch', 'Stored document content did not match its checksum.'
        )
    stage('EXTRACTING')
    user_id = int(job['user_id'])
    filename = job['filename']
    provider, model = job['embedding_provider'], job['embedding_model']
    config = get_provider_config(user_id)
    if (config['embedding_provider'], config['embedding_model']) != (provider, model):
        raise ProcessingError(
            'provider_changed',
            'Choose Re-index to use the new embedding model, or restore the previous model and retry.',
        )
    started = perf_counter()
    try:
        text = extract_stream(BytesIO(data), filename.rsplit('.', 1)[1].lower()).strip()
    except Exception as exc:
        raise ProcessingError(
            'invalid_document', 'Unable to read this file. Choose a valid, unencrypted document.'
        ) from exc
    stage('CHUNKING')
    extracted = perf_counter()
    if not text:
        raise ProcessingError('empty_document', 'The file contains no readable text.')
    chunks = split_text(text)
    del text
    if not chunks:
        raise ProcessingError('empty_document', 'The file contains no readable text.')
    chunked = perf_counter()

    stage('EMBEDDING')
    namespace = model_namespace(user_id, provider, model)
    embed_size = settings().get('EMBEDDING_BATCH_SIZE', 24)
    upsert_size = settings().get('VECTOR_UPSERT_BATCH_SIZE', 24)
    if not 1 <= embed_size <= 96 or not 1 <= upsert_size <= 100:
        raise ProcessingError(
            'invalid_batch_size',
            'Embedding and indexing batch settings are outside supported limits.',
        )
    embed_seconds = index_seconds = 0.0
    for offset in range(0, len(chunks), embed_size):
        batch = chunks[offset : offset + embed_size]
        last_batch = offset + len(batch) == len(chunks)
        if job.get('attempt_count', 1) > 1:
            try:
                complete = indexed_batch_matches(namespace, job['document_id'], offset, batch)
            except Exception as exc:
                raise _remote_error(exc, 'indexing') from exc
            if complete:
                stage('INDEXING' if last_batch else 'EMBEDDING')
                continue
        before = perf_counter()
        try:
            vectors = embed_texts(
                provider=provider,
                model=model,
                api_key=config.get('embedding_api_key'),
                texts=batch,
                attempts=1,
            )
            if len(vectors) != len(batch) or not vectors or not all(vectors):
                raise ValueError('Invalid embedding count or dimension.')
        except Exception as exc:
            raise _remote_error(exc, 'embedding') from exc
        embed_seconds += perf_counter() - before
        # Batches are indexed as they are produced. Only announce INDEXING after the last embedding call.
        label = 'INDEXING' if last_batch else 'EMBEDDING'
        for i in range(0, len(batch), upsert_size):
            stage(label)
            before = perf_counter()
            try:
                upsert_vectors(
                    user_id,
                    job['document_id'],
                    filename,
                    batch[i : i + upsert_size],
                    vectors[i : i + upsert_size],
                    offset=offset + i,
                    namespace=namespace,
                )
            except Exception as exc:
                raise _remote_error(exc, 'indexing') from exc
            index_seconds += perf_counter() - before
    log.info(
        'ingestion_processed job_id=%s request_id=%s chunks=%d extraction_ms=%.1f chunking_ms=%.1f '
        'embedding_ms=%.1f indexing_ms=%.1f duration_ms=%.1f',
        job['job_id'],
        job['request_id'],
        len(chunks),
        (extracted - started) * 1000,
        (chunked - extracted) * 1000,
        embed_seconds * 1000,
        index_seconds * 1000,
        (perf_counter() - started) * 1000,
    )
    return len(chunks)
