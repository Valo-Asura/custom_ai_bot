from __future__ import annotations

from hashlib import sha256
from pathlib import Path
from typing import Any
from uuid import uuid4

from starlette.datastructures import UploadFile

from backend.features.documents.chunking import split_text
from backend.features.documents.jobs import begin_delete, list_jobs
from backend.features.documents.repository import (
    create_document_record,
    delete_document_record,
    get_document_by_id,
    list_user_documents,
    update_chunk_count,
)
from backend.features.documents.uploads import extract_text, read_upload
from backend.models.vectors import (
    delete_document_vectors,
    delete_namespace,
    model_namespace,
    upsert_vectors,
)
from backend.runtime import settings
from backend.services.embeddings import embed_texts


def _upload_path() -> Path:
    path = Path(settings()['UPLOAD_FOLDER'])
    path.mkdir(parents=True, exist_ok=True)
    return path


def _remove_local_file(stored_filename: str) -> None:
    if not stored_filename or stored_filename != Path(stored_filename).name:
        return
    file_path = _upload_path() / stored_filename
    file_path.unlink(missing_ok=True)


def delete_document_assets(document: dict[str, Any]) -> None:
    user_id, document_id = int(document['user_id']), int(document['id'])
    if not begin_delete(document_id, user_id):
        raise ValueError(
            'This document is processing. Try deleting it again after processing finishes.'
        )
    job = next((item for item in list_jobs(user_id) if item['document_id'] == document_id), None)
    if (
        job is None
        or job['started_at'] is not None
        or document['chunk_count']
        or job.get('cleanup_namespace')
    ):
        # Reload after acquiring the delete fence in case a replacement just published.
        current = get_document_by_id(document_id)
        if current:
            namespaces = {current['pinecone_namespace']}
            if job:
                if job.get('cleanup_namespace'):
                    namespaces.add(job['cleanup_namespace'])
                if job['started_at'] is not None:
                    namespaces.add(
                        model_namespace(user_id, job['embedding_provider'], job['embedding_model'])
                    )
            for namespace in namespaces:
                delete_document_vectors(user_id, document_id, namespace=namespace)
    _remove_local_file(str(document['stored_filename']))
    delete_document_record(document_id)


def ingest_document(
    user_id: int, uploaded_file: UploadFile, provider_config: dict[str, Any]
) -> dict[str, Any]:
    safe_name, _, content = read_upload(uploaded_file)
    extension = safe_name.rsplit('.', 1)[1].lower()
    namespace = model_namespace(
        user_id, provider_config['embedding_provider'], provider_config['embedding_model']
    )
    digest = sha256(content).hexdigest()
    documents = list_user_documents(user_id)
    previous = None
    for doc in documents:
        stored = doc['stored_filename']
        matches = stored.startswith(digest + '.')
        # Older synchronous uploads used a random name without a content digest.
        if not matches and len(stored.split('.')[0]) == 32 and Path(stored).name == stored:
            path = _upload_path() / stored
            matches = path.is_file() and sha256(path.read_bytes()).hexdigest() == digest
        if matches and doc['chunk_count']:
            if doc['pinecone_namespace'] == namespace:
                return doc
            previous = doc
            break
    if not previous and len(documents) >= 2:
        raise ValueError('Account limit reached. Delete a document to upload another.')
    stored_filename = f'{digest}.{uuid4().hex}.{extension}'
    file_path = _upload_path() / stored_filename
    document_id = None
    try:
        file_path.write_bytes(content)
        text = extract_text(file_path, extension).strip()
        chunks = split_text(text) if text else []
        if not chunks:
            raise ValueError('The uploaded file did not contain readable text.')
        embeddings = embed_texts(
            provider=str(provider_config['embedding_provider']),
            model=str(provider_config['embedding_model']),
            api_key=str(provider_config.get('embedding_api_key') or '').strip() or None,
            texts=chunks,
        )
        if len(embeddings) != len(chunks) or not all(embeddings):
            raise ValueError('Incomplete embeddings. Retry the upload.')
        document_id = create_document_record(
            user_id, safe_name, stored_filename, extension, namespace
        )
        upsert_vectors(user_id, document_id, safe_name, chunks, embeddings, namespace=namespace)
        update_chunk_count(document_id, len(chunks))
    except Exception:
        _remove_local_file(stored_filename)
        if document_id is not None:
            # Retain the zero-chunk record if remote cleanup fails, so the user
            # can safely retry deletion. Retrieval excludes unpublished rows.
            try:
                delete_document_vectors(user_id, document_id, namespace=namespace)
            except ValueError:
                raise ValueError(
                    'Index cleanup pending. Retry Delete on the incomplete file.'
                ) from None
            delete_document_record(document_id)
        raise

    if previous:
        try:
            delete_document_assets(previous)
        except ValueError:
            raise ValueError(
                'New version saved. Delete the previous version to finish cleanup.'
            ) from None
    document = get_document_by_id(document_id)
    if not document:
        raise ValueError('Document metadata could not be reloaded after upload.')
    return document


def clear_documents(user_id: int, *, remove_namespace: bool) -> None:
    for document in list_user_documents(user_id):
        delete_document_assets(document)
    if remove_namespace:
        delete_namespace(user_id)
