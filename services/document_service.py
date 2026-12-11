from __future__ import annotations

from pathlib import Path
from typing import BinaryIO
from typing import Any
from uuid import uuid4

from runtime import settings
from starlette.datastructures import UploadFile

from database.db import get_db
from services.chunking_service import split_text
from services.embedding_service import embed_texts
from services.pinecone_service import delete_document_vectors, upsert_vectors


def allowed_file(filename: str) -> bool:
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in settings()['ALLOWED_EXTENSIONS']


def _upload_path() -> Path:
    upload_folder = settings()['UPLOAD_FOLDER']
    path = upload_folder if isinstance(upload_folder, Path) else Path(upload_folder)
    path.mkdir(parents=True, exist_ok=True)
    return path


def extract_stream(stream: BinaryIO, file_type: str) -> str:
    if file_type == 'txt':
        return stream.read().decode('utf-8-sig')
    if file_type == 'pdf':
        from pypdf import PdfReader
        reader = PdfReader(stream)
        if reader.is_encrypted or len(reader.pages) > 1500:
            raise ValueError('Choose an unencrypted PDF with at most 1500 pages.')
        texts = []
        total = 0
        for page in reader.pages:
            value = page.extract_text() or ''
            total += len(value)
            if total > 8_000_000:
                raise ValueError('Extracted PDF text exceeds the ingestion limit.')
            texts.append(value)
        return '\n'.join(texts)
    if file_type == 'docx':
        from docx import Document
        doc = Document(stream)
        return '\n'.join(paragraph.text for paragraph in doc.paragraphs)
    raise ValueError('Unsupported file type.')


def extract_text(file_path: Path, file_type: str) -> str:
    with file_path.open('rb') as stream:
        return extract_stream(stream, file_type)


def list_user_documents(user_id: int) -> list[dict[str, Any]]:
    db = get_db()
    # SECURITY:IDOR - always filter records by current user_id.
    rows = db.execute(
        'SELECT * FROM uploaded_documents WHERE user_id = ? ORDER BY uploaded_at DESC, id DESC',
        (user_id,),
    ).fetchall()
    return [dict(row) for row in rows]


def list_all_documents() -> list[dict[str, Any]]:
    db = get_db()
    rows = db.execute(
        '''
        SELECT uploaded_documents.*, users.email
        FROM uploaded_documents
        JOIN users ON users.id = uploaded_documents.user_id
        ORDER BY uploaded_at DESC, uploaded_documents.id DESC
        '''
    ).fetchall()
    return [dict(row) for row in rows]


def get_document_by_id(document_id: int) -> dict[str, Any] | None:
    db = get_db()
    row = db.execute('SELECT * FROM uploaded_documents WHERE id = ?', (document_id,)).fetchone()
    return dict(row) if row else None


def create_document_record(
    user_id: int,
    original_filename: str,
    stored_filename: str,
    file_type: str,
    pinecone_namespace: str,
) -> int:
    db = get_db()
    cursor = db.execute(
        '''
        INSERT INTO uploaded_documents (
            user_id,
            original_filename,
            stored_filename,
            file_type,
            pinecone_namespace,
            chunk_count
        ) VALUES (?, ?, ?, ?, ?, 0)
        ''',
        (user_id, original_filename, stored_filename, file_type, pinecone_namespace),
    )
    db.commit()
    return int(cursor.lastrowid)


def update_chunk_count(document_id: int, chunk_count: int) -> None:
    db = get_db()
    db.execute('UPDATE uploaded_documents SET chunk_count = ? WHERE id = ?', (chunk_count, document_id))
    db.commit()


def delete_document_record(document_id: int) -> None:
    db = get_db()
    db.execute('DELETE FROM uploaded_documents WHERE id = ?', (document_id,))
    db.commit()


def _remove_local_file(stored_filename: str) -> None:
    if not stored_filename or stored_filename != Path(stored_filename).name:
        return
    file_path = _upload_path() / stored_filename
    file_path.unlink(missing_ok=True)


def delete_document_assets(document: dict[str, Any]) -> None:
    from database.ingestion_store import begin_delete, list_jobs
    user_id, document_id = int(document['user_id']), int(document['id'])
    if not begin_delete(document_id, user_id):
        raise ValueError('This document is processing. Try deleting it again after processing finishes.')
    job = next((item for item in list_jobs(user_id) if item['document_id'] == document_id), None)
    if job is None or job['started_at'] is not None:
        delete_document_vectors(user_id, document_id, namespace=document['pinecone_namespace'])
    _remove_local_file(str(document['stored_filename']))
    delete_document_record(document_id)


def ingest_document(user_id: int, uploaded_file: UploadFile, provider_config: dict[str, Any]) -> dict[str, Any]:
    from services.ingestion_processing import read_upload
    safe_name, _, content, _ = read_upload(uploaded_file)
    extension = safe_name.rsplit('.', 1)[1].lower()
    stored_filename = f'{uuid4().hex}.{extension}'
    file_path = _upload_path() / stored_filename
    document_id = None
    try:
        file_path.write_bytes(content)
        text = extract_text(file_path, extension).strip()
        chunks = split_text(text) if text else []
        if not chunks:
            raise ValueError('The uploaded file did not contain readable text.')
        from services.pinecone_service import model_namespace
        namespace = model_namespace(user_id, provider_config['embedding_provider'], provider_config['embedding_model'])
        document_id = create_document_record(user_id, safe_name, stored_filename, extension, namespace)
        embeddings = embed_texts(
            provider=str(provider_config['embedding_provider']),
            model=str(provider_config['embedding_model']),
            api_key=str(provider_config.get('embedding_api_key') or '').strip() or None,
            texts=chunks,
        )
        upsert_vectors(user_id, document_id, safe_name, chunks, embeddings, namespace=namespace)
        update_chunk_count(document_id, len(chunks))
    except Exception:
        if document_id is not None:
            delete_document_record(document_id)
        _remove_local_file(stored_filename)
        raise

    document = get_document_by_id(document_id)
    if not document:
        raise ValueError('Document metadata could not be reloaded after upload.')
    return document
