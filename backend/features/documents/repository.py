from typing import Any

from backend.database.connection import get_db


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
        """
        SELECT uploaded_documents.*, users.email
        FROM uploaded_documents
        JOIN users ON users.id = uploaded_documents.user_id
        ORDER BY uploaded_at DESC, uploaded_documents.id DESC
        """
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
        """
        INSERT INTO uploaded_documents (
            user_id,
            original_filename,
            stored_filename,
            file_type,
            pinecone_namespace,
            chunk_count
        ) VALUES (?, ?, ?, ?, ?, 0)
        """,
        (user_id, original_filename, stored_filename, file_type, pinecone_namespace),
    )
    db.commit()
    return int(cursor.lastrowid)


def update_chunk_count(document_id: int, chunk_count: int) -> None:
    db = get_db()
    db.execute(
        'UPDATE uploaded_documents SET chunk_count = ? WHERE id = ?', (chunk_count, document_id)
    )
    db.commit()


def delete_document_record(document_id: int) -> None:
    db = get_db()
    db.execute('DELETE FROM uploaded_documents WHERE id = ?', (document_id,))
    db.commit()
