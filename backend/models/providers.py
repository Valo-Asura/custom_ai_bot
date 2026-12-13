from typing import Any

from backend.config import clean_api_key
from backend.credentials import reveal, seal
from backend.database.connection import get_db
from backend.runtime import settings


def get_provider_config(user_id: int) -> dict[str, Any]:
    db = get_db()
    # SECURITY:IDOR - always filter records by current user_id.
    row = db.execute('SELECT * FROM provider_configs WHERE user_id = ?', (user_id,)).fetchone()
    if row:
        record = dict(row)
        for field in ('chat_api_key', 'embedding_api_key'):
            record[field] = reveal(record[field], user_id, field)
        return record
    return {
        'user_id': user_id,
        'chat_provider': settings()['DEFAULT_CHAT_PROVIDER'],
        'chat_model': settings()['DEFAULT_CHAT_MODEL'],
        'chat_api_key': '',
        'embedding_provider': settings()['DEFAULT_EMBEDDING_PROVIDER'],
        'embedding_model': settings()['DEFAULT_EMBEDDING_MODEL'],
        'embedding_api_key': '',
        'created_at': None,
        'updated_at': None,
    }


def upsert_provider_config(
    user_id: int,
    chat_provider: str,
    chat_model: str,
    chat_api_key: str,
    embedding_provider: str,
    embedding_model: str,
    embedding_api_key: str,
    clear_chat_key: bool = False,
    clear_embedding_key: bool = False,
) -> None:
    db = get_db()
    existing = db.execute('SELECT * FROM provider_configs WHERE user_id = ?', (user_id,)).fetchone()

    def saved_key(kind, value, provider, clear):
        field = kind + '_api_key'
        if clear:
            return ''
        cleaned = clean_api_key(value)
        if cleaned:
            return seal(cleaned, user_id, field)
        if existing and existing[kind + '_provider'] == provider:
            return existing[field]
        return ''

    final_chat_api_key = saved_key('chat', chat_api_key, chat_provider, clear_chat_key)
    final_embedding_api_key = saved_key(
        'embedding', embedding_api_key, embedding_provider, clear_embedding_key
    )
    if existing:
        db.execute(
            """
            UPDATE provider_configs
            SET chat_provider = ?,
                chat_model = ?,
                chat_api_key = ?,
                embedding_provider = ?,
                embedding_model = ?,
                embedding_api_key = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE user_id = ?
            """,
            (
                chat_provider,
                chat_model,
                final_chat_api_key,
                embedding_provider,
                embedding_model,
                final_embedding_api_key,
                user_id,
            ),
        )
    else:
        db.execute(
            """
            INSERT INTO provider_configs (
                user_id,
                chat_provider,
                chat_model,
                chat_api_key,
                embedding_provider,
                embedding_model,
                embedding_api_key
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user_id,
                chat_provider,
                chat_model,
                final_chat_api_key,
                embedding_provider,
                embedding_model,
                final_embedding_api_key,
            ),
        )
    db.commit()


def mask_api_key(value: str | None) -> str:
    return 'Saved' if value else 'Not set'


def list_provider_overview() -> list[dict[str, Any]]:
    db = get_db()
    rows = db.execute(
        """
        SELECT users.email,
               users.role,
               provider_configs.chat_provider,
               provider_configs.chat_model,
               provider_configs.embedding_provider,
               provider_configs.embedding_model,
               provider_configs.chat_api_key,
               provider_configs.embedding_api_key,
               provider_configs.updated_at
        FROM users
        LEFT JOIN provider_configs ON provider_configs.user_id = users.id
        ORDER BY users.created_at DESC, users.id DESC
        """
    ).fetchall()
    items: list[dict[str, Any]] = []
    for row in rows:
        item = dict(row)
        item['chat_api_key_masked'] = mask_api_key(item.pop('chat_api_key', None))
        item['embedding_api_key_masked'] = mask_api_key(item.pop('embedding_api_key', None))
        items.append(item)
    return items
