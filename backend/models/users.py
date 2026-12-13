from typing import Any

from backend.database.connection import get_db


def get_user_by_id(user_id: int) -> dict[str, Any] | None:
    db = get_db()
    row = db.execute(
        'SELECT id, email, role, created_at FROM users WHERE id = ?', (user_id,)
    ).fetchone()
    return dict(row) if row else None


def list_users() -> list[dict[str, Any]]:
    db = get_db()
    rows = db.execute(
        'SELECT id, email, role, created_at FROM users ORDER BY created_at DESC, id DESC'
    ).fetchall()
    return [dict(row) for row in rows]


def count_users() -> int:
    db = get_db()
    row = db.execute('SELECT COUNT(*) AS total FROM users').fetchone()
    return int(row['total'])


def delete_user(user_id: int) -> None:
    db = get_db()
    db.execute("DELETE FROM users WHERE id = ? AND role != 'admin'", (user_id,))
    db.commit()


def get_user_by_email(email: str) -> dict[str, Any] | None:
    row = (
        get_db()
        .execute('SELECT id, email, role, created_at FROM users WHERE email = ?', (email,))
        .fetchone()
    )
    return dict(row) if row else None


def get_login_record(email: str) -> dict[str, Any] | None:
    """The password hash must stay inside the authentication service."""
    row = get_db().execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    return dict(row) if row else None


def create_user(email: str, password_hash: str, role: str, *, user_id: int | None = None) -> int:
    db = get_db()
    if user_id is None:
        cursor = db.execute(
            'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
            (email, password_hash, role),
        )
        user_id = int(cursor.lastrowid)
    else:
        db.execute(
            'INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)',
            (user_id, email, password_hash, role),
        )
    db.commit()
    return user_id
