"""Credentials and account registration, independent of HTTP sessions."""

from typing import Any

from werkzeug.security import check_password_hash, generate_password_hash

from backend.models import users


def authenticate_user(email: str, password: str) -> dict[str, Any] | None:
    user = users.get_login_record(email.strip().lower())
    if not user or not check_password_hash(user['password_hash'], password):
        return None
    user.pop('password_hash')
    return user


def register_user(email: str, password: str, role: str = 'user') -> int:
    email = email.strip().lower()
    if users.get_user_by_email(email):
        raise ValueError('An account with that email already exists.')
    return users.create_user(email, generate_password_hash(password), role)
