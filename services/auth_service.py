from typing import Any

from fastapi import Depends, Request
from werkzeug.security import check_password_hash, generate_password_hash

from database.db import get_db
from runtime import settings


class BrowserRedirect(Exception):
    def __init__(self, location: str):
        self.location = location


def flash(request: Request, message: str, category: str) -> None:
    request.session.setdefault('_flashes', []).append((category, message))


def get_current_user(request: Request) -> dict[str, Any] | None:
    user_id = request.session.get('user_id')
    if not user_id:
        return None
    cached = getattr(request.state, 'current_user', None)
    if cached and cached['id'] == user_id:
        return cached
    db = get_db()
    row = db.execute('SELECT id, email, role, created_at FROM users WHERE id = ?', (user_id,)).fetchone()
    if row:
        request.state.current_user = dict(row)
        return request.state.current_user
    if settings()['IS_VERCEL'] and not settings()['MONGODB_URI']:
        return restore_legacy_session(request.session)
    request.session.clear()
    return None


def restore_legacy_session(session: dict) -> dict[str, Any] | None:
    # Legacy serverless SQLite can start with a fresh temporary database.
    user_id = session.get('user_id')
    email = str(session.get('user_email') or '').strip().lower()
    role = str(session.get('user_role') or 'user').strip().lower()
    if not user_id or not email or role not in {'admin', 'user'}:
        return None
    db = get_db()
    existing = db.execute('SELECT id, email, role, created_at FROM users WHERE email = ?', (email,)).fetchone()
    if existing:
        start_session_data(session, dict(existing))
        return dict(existing)
    password_hash = generate_password_hash(f'session-recovery-{user_id}-{email}')
    db.execute('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)',
               (user_id, email, password_hash, role))
    db.commit()
    restored = db.execute('SELECT id, email, role, created_at FROM users WHERE id = ?', (user_id,)).fetchone()
    return dict(restored) if restored else None


def require_user(request: Request) -> dict[str, Any]:
    user = get_current_user(request)
    if user is None:
        flash(request, 'Please log in to continue.', 'error')
        raise BrowserRedirect('/login')
    return user


def require_admin(request: Request, user: dict = Depends(require_user)) -> dict[str, Any]:
    if user['role'] != 'admin':
        flash(request, 'Admin access is required.', 'error')
        raise BrowserRedirect('/dashboard')
    return user


def authenticate_user(email: str, password: str) -> dict[str, Any] | None:
    db = get_db()
    row = db.execute('SELECT * FROM users WHERE email = ?', (email.strip().lower(),)).fetchone()
    if not row:
        return None
    if not check_password_hash(row['password_hash'], password):
        return None
    return dict(row)


def register_user(email: str, password: str, role: str = 'user') -> int:
    normalized_email = email.strip().lower()
    db = get_db()
    existing = db.execute('SELECT id FROM users WHERE email = ?', (normalized_email,)).fetchone()
    if existing:
        raise ValueError('An account with that email already exists.')

    # SECURITY:AUTH - password hashing required before storing user credentials.
    password_hash = generate_password_hash(password)
    cursor = db.execute(
        'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
        (normalized_email, password_hash, role),
    )
    db.commit()
    return int(cursor.lastrowid)


def start_session_data(session: dict, user: dict[str, Any]) -> None:
    session.clear()
    session.update(user_id=user['id'], user_email=user['email'], user_role=user['role'])
