from typing import Any

from fastapi import Depends, Request
from werkzeug.security import generate_password_hash

from backend.models import users
from backend.runtime import settings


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
    row = users.get_user_by_id(user_id)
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
    existing = users.get_user_by_email(email)
    if existing:
        start_session_data(session, dict(existing))
        return dict(existing)
    password_hash = generate_password_hash(f'session-recovery-{user_id}-{email}')
    users.create_user(email, password_hash, role, user_id=user_id)
    return users.get_user_by_id(user_id)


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


def start_session_data(session: dict, user: dict[str, Any]) -> None:
    session.clear()
    session.update(user_id=user['id'], user_email=user['email'], user_role=user['role'])
