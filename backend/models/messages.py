from typing import Any

from backend.database.connection import get_db


def _store_message(user_id: int, role: str, content: str) -> None:
    db = get_db()
    db.execute(
        'INSERT INTO chat_messages (user_id, role, content) VALUES (?, ?, ?)',
        (user_id, role, content),
    )
    db.commit()


def list_chat_messages(user_id: int, limit: int = 30) -> list[dict[str, Any]]:
    db = get_db()
    rows = db.execute(
        """
        SELECT id, role, content, created_at
        FROM chat_messages
        WHERE user_id = ?
        ORDER BY id DESC
        LIMIT ?
        """,
        (user_id, limit),
    ).fetchall()
    return [dict(row) for row in reversed(rows)]


def save_exchange(user_id: int, question: str, answer: str) -> None:
    _store_message(user_id, 'user', question)
    _store_message(user_id, 'assistant', answer)


def clear_chat_messages(user_id: int) -> None:
    db = get_db()
    db.execute('DELETE FROM chat_messages WHERE user_id = ?', (user_id,))
    db.commit()
