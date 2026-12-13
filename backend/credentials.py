"""Authenticated encryption of saved per-account provider credentials."""

import json
import os
from pathlib import Path

from cryptography.fernet import Fernet, InvalidToken

from backend.runtime import settings

PREFIX = 'fernet:v1:'
LOCAL_KEY = Path.home() / '.config' / 'custom-ai-bot' / 'provider.key'


class CredentialError(RuntimeError):
    """Keep key material and library exceptions out of user-facing errors."""


def create_local_key():
    """Create once, with owner-only access. Never replace an existing key."""
    LOCAL_KEY.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with os.fdopen(os.open(LOCAL_KEY, os.O_WRONLY | os.O_EXCL | os.O_CREAT, 0o600), 'wb') as f:
        f.write(Fernet.generate_key())


def cipher():
    config = settings()
    key = config.get('PROVIDER_ENCRYPTION_KEY')
    if not key and not (config['IS_VERCEL'] or config['MONGODB_URI'] or config.get('TESTING')):
        try:
            key = LOCAL_KEY.read_bytes().strip()
        except OSError:
            pass
    if not key:
        raise CredentialError('Provider encryption key is missing. See the credential setup guide.')
    try:
        return Fernet(key)
    except (TypeError, ValueError):
        raise CredentialError('Invalid provider encryption key.') from None


def seal(value, user_id, field):
    if not value:
        return ''
    payload = json.dumps([user_id, field, value]).encode()
    return PREFIX + cipher().encrypt(payload).decode()


def reveal(value, user_id, field):
    if not value:
        return ''
    if not value.startswith(PREFIX):
        raise CredentialError('Stored provider credentials require migration.')
    try:
        owner, kind, secret = json.loads(cipher().decrypt(value[len(PREFIX) :].encode()))
        if (owner, kind) == (user_id, field):
            return secret
    except (InvalidToken, ValueError, TypeError):
        pass
    raise CredentialError('Cannot unlock provider credentials. Check the configured key.')


def migrate_credentials(db):
    """Idempotent upgrade. Validate all encrypted values before changing any rows."""
    from backend.database.mongo_adapter import MongoDatabase

    mongo = isinstance(db, MongoDatabase)
    fields = ('chat_api_key', 'embedding_api_key')
    if mongo:
        records = db._collection('provider_configs')
        rows = records.find({}, {'user_id': 1, **dict.fromkeys(fields, 1)})
    else:
        rows = db.execute('SELECT user_id, chat_api_key, embedding_api_key FROM provider_configs')
    updates = []
    for row in rows:
        owner = row['user_id']
        for field in fields:
            value = row[field]
            if not value:
                continue
            if value.startswith(PREFIX):
                reveal(value, owner, field)
                continue
            encrypted = seal(value, owner, field)
            if reveal(encrypted, owner, field) != value:
                raise CredentialError('Credential verification failed.')
            updates.append((owner, field, value, encrypted))
    for owner, field, old, new in updates:
        if mongo:
            records.update_one({'user_id': owner, field: old}, {'$set': {field: new}})
        else:
            db.execute(
                f'UPDATE provider_configs SET {field}=? WHERE user_id=? AND {field}=?',
                (new, owner, old),
            )
    return len(updates)


def main():
    from backend.config import load_settings
    from backend.database.connection import database_scope, get_db
    from backend.database.mongo_adapter import MongoDatabase

    config = load_settings()
    local = not (config['MONGODB_URI'] or config['IS_VERCEL'])
    with database_scope(config):
        db = get_db()
        if config['MONGODB_URI'] and not isinstance(db, MongoDatabase):
            raise CredentialError('Database unavailable. Migration cancelled.')
        if local and not config['PROVIDER_ENCRYPTION_KEY'] and not LOCAL_KEY.exists():
            if db.execute(
                "SELECT 1 FROM provider_configs WHERE chat_api_key LIKE 'fernet:%' OR embedding_api_key LIKE 'fernet:%' LIMIT 1"
            ).fetchone():
                raise CredentialError('Restore the original encryption key before starting.')
            create_local_key()
        cipher()
        if isinstance(db, MongoDatabase):
            count = migrate_credentials(db)
        else:
            db.execute('PRAGMA secure_delete=ON')
            with db:
                db.execute('BEGIN IMMEDIATE')
                count = migrate_credentials(db)
        print(f'Provider credential migration complete. Fields encrypted: {count}.')


if __name__ == '__main__':
    main()
