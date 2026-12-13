from __future__ import annotations

import sqlite3
from contextlib import contextmanager
from pathlib import Path
from threading import Lock
from time import monotonic
from typing import Any

from pymongo import ASCENDING, MongoClient
from pymongo.errors import DuplicateKeyError
from werkzeug.security import generate_password_hash

from backend.database.mongo_adapter import MongoDatabase, ensure_job_indexes
from backend.runtime import operation, operation_state, settings

_mongo_client: MongoClient | None = None
_mongo_unavailable_reason: str | None = None
_mongo_verified = False
_mongo_indexes_ready = False
_mongo_retry_at = 0.0
_sqlite_init_lock = Lock()
_sqlite_files: dict[Path, tuple[int, int]] = {}


def _using_mongodb() -> bool:
    return bool(settings().get('MONGODB_URI'))


def _ensure_sqlite_supported() -> None:
    if _using_mongodb():
        return
    database_url = settings().get('DATABASE_URL')
    if database_url and not database_url.startswith('sqlite'):
        raise RuntimeError(
            'DATABASE_URL is reserved as a deployment adapter placeholder. '
            'This application ships with SQLite only unless MONGODB_URI is configured. '
            'Use MongoDB or extend an external SQL adapter for other engines.'
        )


def _database_path() -> Path:
    configured = settings()['DATABASE_PATH']
    if isinstance(configured, Path):
        return configured
    return Path(configured)


def _get_mongo_client() -> MongoClient:
    global _mongo_client
    if _mongo_client is None:
        _mongo_client = MongoClient(
            settings()['MONGODB_URI'],
            serverSelectionTimeoutMS=settings()['MONGO_SERVER_SELECTION_TIMEOUT_MS'],
            connectTimeoutMS=settings()['MONGO_CONNECT_TIMEOUT_MS'],
            socketTimeoutMS=settings()['MONGO_SOCKET_TIMEOUT_MS'],
            connect=False,
        )
    return _mongo_client


def _get_mongo_db() -> MongoDatabase:
    client = _get_mongo_client()
    db_name = settings()['MONGODB_DB_NAME']
    return MongoDatabase(client[db_name])


def _sqlite_connection() -> sqlite3.Connection:
    _ensure_sqlite_supported()
    database_path = _database_path()
    database_path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(database_path, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.execute('PRAGMA foreign_keys = ON;')
    # Bootstrap once per database file per process, including a recreated fallback.
    with _sqlite_init_lock:
        stat = database_path.stat()
        identity = (stat.st_dev, stat.st_ino)
        if _sqlite_files.get(database_path) != identity or stat.st_size == 0:
            try:
                _init_sqlite_connection(connection)
            except Exception:
                connection.close()
                raise
            _sqlite_files[database_path] = identity
    return connection


def _init_sqlite_connection(connection: sqlite3.Connection) -> None:
    schema_path = Path(__file__).with_name('schema.sql')
    connection.executescript(schema_path.read_text(encoding='utf-8'))

    with connection:
        connection.execute('BEGIN IMMEDIATE')
        if 'cleanup_namespace' not in {
            row[1] for row in connection.execute('PRAGMA table_info(ingestion_jobs)')
        }:
            connection.execute('ALTER TABLE ingestion_jobs ADD COLUMN cleanup_namespace TEXT')

    admin_email = settings()['ADMIN_EMAIL'].strip().lower()
    existing_admin = connection.execute(
        'SELECT id FROM users WHERE email = ?', (admin_email,)
    ).fetchone()
    if not existing_admin:
        connection.execute(
            'INSERT OR IGNORE INTO users (email, password_hash, role) VALUES (?, ?, ?)',
            (admin_email, generate_password_hash(settings()['ADMIN_PASSWORD']), 'admin'),
        )
    connection.commit()


def get_db() -> Any:
    state = operation_state()
    if 'db' not in state:
        if _using_mongodb():
            global _mongo_unavailable_reason, _mongo_verified, _mongo_retry_at
            if not settings().get('BACKGROUND_INGESTION') and monotonic() < _mongo_retry_at:
                state['db'] = _sqlite_connection()
                return state['db']
            try:
                mongo_db = _get_mongo_db()
                if not _mongo_verified:
                    _get_mongo_client().admin.command('ping')
                    _mongo_verified = True
                _mongo_unavailable_reason = None
                state['db'] = mongo_db
            except Exception:
                if settings().get('BACKGROUND_INGESTION'):
                    # The durable queue and session identities must share one database.
                    _mongo_unavailable_reason = 'connection unavailable'
                    raise RuntimeError('The ingestion database is unavailable.') from None
                # Avoid a new DNS lookup on every navigation during an outage.
                _mongo_retry_at = monotonic() + 30
                _mongo_unavailable_reason = 'connection unavailable'
                state['db'] = _sqlite_connection()
        else:
            state['db'] = _sqlite_connection()
    return state['db']


def close_db(_: Any = None) -> None:
    connection = operation_state().pop('db', None)
    if connection is not None and hasattr(connection, 'close'):
        connection.close()


@contextmanager
def database_scope(config: dict[str, Any]):
    with operation(config):
        try:
            yield
        finally:
            close_db()


def _init_mongo_indexes(adapter: MongoDatabase) -> None:
    global _mongo_indexes_ready
    if not settings()['MONGO_AUTO_CREATE_INDEXES']:
        _mongo_indexes_ready = True
        return
    if _mongo_indexes_ready:
        return
    db = adapter._db
    db['users'].create_index([('id', ASCENDING)], unique=True)
    db['users'].create_index([('email', ASCENDING)], unique=True)
    db['bot_profiles'].create_index([('id', ASCENDING)], unique=True)
    db['bot_profiles'].create_index([('user_id', ASCENDING)], unique=True)
    db['provider_configs'].create_index([('id', ASCENDING)], unique=True)
    db['provider_configs'].create_index([('user_id', ASCENDING)], unique=True)
    db['uploaded_documents'].create_index([('id', ASCENDING)], unique=True)
    db['uploaded_documents'].create_index([('user_id', ASCENDING)])
    db['chat_messages'].create_index([('id', ASCENDING)], unique=True)
    db['chat_messages'].create_index([('user_id', ASCENDING)])
    _mongo_indexes_ready = True


def init_db() -> None:
    db = get_db()
    if isinstance(db, MongoDatabase):
        if settings().get('BACKGROUND_INGESTION'):
            ensure_job_indexes(db)
        _init_mongo_indexes(db)
        ensure_default_admin()


def ensure_default_admin() -> None:
    db = get_db()
    admin_email = settings()['ADMIN_EMAIL'].strip().lower()
    admin_password = settings()['ADMIN_PASSWORD']

    existing_admin = db.execute('SELECT id FROM users WHERE email = ?', (admin_email,)).fetchone()
    if existing_admin:
        return

    password_hash = generate_password_hash(admin_password)
    try:
        db.execute(
            'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)',
            (admin_email, password_hash, 'admin'),
        )
        db.commit()
    except DuplicateKeyError:
        if not db.execute('SELECT id FROM users WHERE email = ?', (admin_email,)).fetchone():
            raise


def database_health(check_remote: bool = False) -> dict[str, str]:
    try:
        if _using_mongodb() and not check_remote:
            if _mongo_unavailable_reason:
                return {
                    'status': 'error',
                    'message': f'MongoDB unavailable, using SQLite fallback: {_mongo_unavailable_reason}',
                }
            return {'status': 'ok', 'message': 'MongoDB configured'}
        if _using_mongodb() and _mongo_unavailable_reason is None:
            _get_mongo_client().admin.command('ping')
            return {'status': 'ok', 'message': 'MongoDB connection OK'}
        db = get_db()
        db.execute('SELECT 1').fetchone()
        if _using_mongodb() and _mongo_unavailable_reason:
            return {
                'status': 'error',
                'message': f'MongoDB unavailable, using SQLite fallback: {_mongo_unavailable_reason}',
            }
        return {'status': 'ok', 'message': 'SQLite connection OK'}
    except Exception as exc:  # pragma: no cover - defensive health path
        backend = 'MongoDB' if _using_mongodb() else 'SQLite'
        return {'status': 'error', 'message': f'{backend} error: {exc}'}
