"""Upload validation and bounded, replayable Python processing for ingestion jobs."""
from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from hashlib import sha256
from io import BytesIO
import logging
from pathlib import PurePosixPath
from time import perf_counter
from typing import Any
from xml.etree import ElementTree
from zipfile import BadZipFile, ZipFile

from runtime import settings
import requests
from starlette.datastructures import UploadFile
from werkzeug.utils import secure_filename

from services.chunking_service import split_text
from services.document_service import extract_stream
from services.embedding_service import embed_texts
from services.pinecone_service import indexed_batch_matches, model_namespace, upsert_vectors
from services.provider_service import get_provider_config

log = logging.getLogger(__name__)
MIMES = {
    'txt': 'text/plain',
    'pdf': 'application/pdf',
    'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}


class ProcessingError(ValueError):
    def __init__(self, code: str, message: str, retryable: bool = False, retry_after: float = 0):
        super().__init__(message)
        self.code, self.message, self.retryable = code, message, retryable
        self.retry_after = retry_after


def _validate_docx(data: bytes) -> None:
    try:
        with ZipFile(BytesIO(data)) as archive:
            entries = archive.infolist()
            size = sum(entry.file_size for entry in entries)
            names = set(archive.namelist())
            if (len(entries) > 1024 or len(entries) != len(names) or size > 32 * 1024**2
                    or any(entry.flag_bits & 1 or entry.file_size > max(128 * 1024, entry.compress_size * 250)
                           or '..' in PurePosixPath(entry.filename).parts or entry.filename.startswith(('/', '\\'))
                           for entry in entries)):
                raise ValueError
            if not {'word/document.xml', '[Content_Types].xml', '_rels/.rels'}.issubset(names):
                raise ValueError
            manifest = archive.getinfo('[Content_Types].xml')
            if manifest.file_size > 128 * 1024:
                raise ValueError
            manifest_data = archive.read(manifest)
            if b'<!' in manifest_data or b'\x00' in manifest_data:
                raise ValueError
            types = ElementTree.fromstring(manifest_data)
            if not any(node.get('PartName') == '/word/document.xml' and
                       node.get('ContentType') == MIMES['docx'].replace('wordprocessingml.document', 'wordprocessingml.document.main+xml')
                       for node in types):
                raise ValueError
    except (ValueError, OSError, RuntimeError, BadZipFile, ElementTree.ParseError, KeyError) as exc:
        raise ProcessingError('invalid_document', 'Choose a valid, unencrypted DOCX file within the archive size limits.') from exc


def read_upload(uploaded_file: UploadFile) -> tuple[str, str, bytes, str]:
    original = uploaded_file.filename or ''
    safe = secure_filename(original)
    extension = safe.rpartition('.')[2].lower()
    if (not safe or len(safe) > 240 or '/' in original or '\\' in original or '\x00' in original
            or '.' not in safe or extension not in MIMES):
        raise ProcessingError('invalid_filename', 'Choose a PDF, DOCX or TXT file with a valid filename.')
    mime = MIMES[extension]
    if (uploaded_file.content_type or '').partition(';')[0].strip().lower() not in {mime, 'application/octet-stream', ''}:
        raise ProcessingError('invalid_mime', 'The file type does not match its extension.')
    limit = settings()['MAX_CONTENT_LENGTH_MB'] * 1024**2
    data = uploaded_file.file.read(limit + 1)
    if len(data) > limit or not data:
        raise ProcessingError('invalid_size', 'The file is empty or exceeds the upload limit.')
    if extension == 'txt':
        try:
            text = data.decode('utf-8-sig')
            if not text.strip() or any(ord(c) < 32 and c not in '\r\n\t\f' for c in text):
                raise ValueError
            if data.startswith((b'%PDF-', b'PK\x03\x04')):
                raise ValueError
        except ValueError as exc:
            raise ProcessingError('invalid_document', 'Choose a readable UTF-8 plain text file.') from exc
    elif extension == 'pdf':
        if not data.startswith(b'%PDF-') or b'startxref' not in data[-4096:] or b'%%EOF' not in data[-1024:]:
            raise ProcessingError('invalid_document', 'Choose a complete PDF file.')
    else:
        _validate_docx(data)
    return safe, mime, data, sha256(data).hexdigest()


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
            header = getattr(response, 'headers', {}).get('Retry-After') if response is not None else None
            if header:
                try:
                    delay = float(header) if header.isnumeric() else (
                        parsedate_to_datetime(header) - datetime.now(timezone.utc)
                    ).total_seconds()
                    retry_after = max(retry_after, min(300.0, delay))
                except (ValueError, TypeError, OverflowError):
                    pass
        if isinstance(current, (requests.Timeout, requests.ConnectionError, ConnectionError, TimeoutError)):
            transient = True
        current = current.__cause__
    log.warning('ingestion_provider_error stage=%s status=%s retryable=%s', stage, http_status, transient)
    message = ('The embedding service could not generate vectors. Check the provider settings and retry.'
               if stage == 'embedding' else 'The vector index could not save this document. Check the index settings and retry.')
    return ProcessingError(f'{stage}_failed', message, transient, retry_after)


def process_job(job: dict[str, Any], data: bytes, stage: Callable[[str], None]) -> int:
    if sha256(data).hexdigest() != job['sha256']:
        raise ProcessingError('checksum_mismatch', 'Stored document content did not match its checksum.')
    stage('EXTRACTING')
    user_id = int(job['user_id'])
    filename = job['filename']
    provider, model = job['embedding_provider'], job['embedding_model']
    config = get_provider_config(user_id)
    if (config['embedding_provider'], config['embedding_model']) != (provider, model):
        raise ProcessingError('provider_changed', 'Restore the embedding provider and model selected at upload before retrying.')
    started = perf_counter()
    try:
        text = extract_stream(BytesIO(data), filename.rsplit('.', 1)[1].lower()).strip()
    except Exception as exc:
        raise ProcessingError('invalid_document', 'Unable to read this file. Choose a valid, unencrypted document.') from exc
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
        raise ProcessingError('invalid_batch_size', 'Embedding and indexing batch settings are outside supported limits.')
    embed_seconds = index_seconds = 0.0
    for offset in range(0, len(chunks), embed_size):
        batch = chunks[offset:offset + embed_size]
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
            vectors = embed_texts(provider=provider, model=model, api_key=config.get('embedding_api_key'),
                                  texts=batch, attempts=1)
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
                upsert_vectors(user_id, job['document_id'], filename, batch[i:i + upsert_size],
                               vectors[i:i + upsert_size], offset=offset + i, namespace=namespace)
            except Exception as exc:
                raise _remote_error(exc, 'indexing') from exc
            index_seconds += perf_counter() - before
    log.info('ingestion_processed job_id=%s request_id=%s chunks=%d extraction_ms=%.1f chunking_ms=%.1f '
             'embedding_ms=%.1f indexing_ms=%.1f duration_ms=%.1f',
             job['job_id'], job['request_id'], len(chunks), (extracted - started) * 1000,
             (chunked - extracted) * 1000, embed_seconds * 1000, index_seconds * 1000,
             (perf_counter() - started) * 1000)
    return len(chunks)
