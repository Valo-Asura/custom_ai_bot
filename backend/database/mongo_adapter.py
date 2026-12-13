"""Map the model layer's SQL operations to the existing MongoDB collections."""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any

from pymongo import ReturnDocument


def mongo_timestamp() -> str:
    return datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')


def _normalize_query(query: str) -> str:
    return ' '.join(query.split())


def _strip_mongo_id(document: dict[str, Any] | None) -> dict[str, Any] | None:
    if document is None:
        return None
    item = dict(document)
    item.pop('_id', None)
    return item


class MongoCursor:
    def __init__(
        self, rows: list[dict[str, Any]] | None = None, *, lastrowid: int | None = None
    ) -> None:
        self._rows = rows or []
        self.lastrowid = lastrowid

    def fetchone(self) -> dict[str, Any] | None:
        return self._rows[0] if self._rows else None

    def fetchall(self) -> list[dict[str, Any]]:
        return list(self._rows)


_document_projection = {
    '_id': 0,
    'id': 1,
    'user_id': 1,
    'original_filename': 1,
    'stored_filename': 1,
    'file_type': 1,
    'pinecone_namespace': 1,
    'chunk_count': 1,
    'uploaded_at': 1,
}


class MongoDatabase:
    def __init__(self, db: Any) -> None:
        self._db = db

    def commit(self) -> None:
        return None

    def close(self) -> None:
        return None

    def executescript(self, _: str) -> None:
        return None

    def _collection(self, name: str):
        return self._db[name]

    def _next_sequence(self, name: str) -> int:
        row = self._collection('counters').find_one_and_update(
            {'_id': name},
            {'$inc': {'value': 1}},
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
        return int(row['value'])

    def _set_sequence_at_least(self, name: str, value: int) -> None:
        self._collection('counters').update_one(
            {'_id': name}, {'$max': {'value': int(value)}}, upsert=True
        )

    def _cascade_delete_user(self, user_id: int) -> None:
        self._collection('bot_profiles').delete_many({'user_id': user_id})
        self._collection('provider_configs').delete_many({'user_id': user_id})
        self._collection('uploaded_documents').delete_many({'user_id': user_id})
        self._collection('ingestion_rate_limits').delete_one({'_id': user_id})
        self._collection('chat_messages').delete_many({'user_id': user_id})
        self._collection('users').delete_one({'id': user_id, 'role': {'$ne': 'admin'}})

    def execute(self, query: str, params: tuple[Any, ...] = ()) -> MongoCursor:
        normalized = _normalize_query(query)

        if normalized == 'SELECT 1':
            return MongoCursor([{'1': 1}])

        if normalized == 'SELECT id, email, role, created_at FROM users WHERE id = ?':
            row = self._collection('users').find_one(
                {'id': int(params[0])}, {'_id': 0, 'id': 1, 'email': 1, 'role': 1, 'created_at': 1}
            )
            return MongoCursor([row] if row else [])

        if normalized == 'SELECT id, email, role, created_at FROM users WHERE email = ?':
            row = self._collection('users').find_one(
                {'email': str(params[0])},
                {'_id': 0, 'id': 1, 'email': 1, 'role': 1, 'created_at': 1},
            )
            return MongoCursor([row] if row else [])

        if normalized == 'SELECT * FROM users WHERE email = ?':
            row = self._collection('users').find_one({'email': str(params[0])}, {'_id': 0})
            return MongoCursor([row] if row else [])

        if normalized == 'SELECT id FROM users WHERE email = ?':
            row = self._collection('users').find_one({'email': str(params[0])}, {'_id': 0, 'id': 1})
            return MongoCursor([row] if row else [])

        if normalized == 'INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)':
            user_id = int(params[0])
            row = {
                'id': user_id,
                'email': str(params[1]).strip().lower(),
                'password_hash': str(params[2]),
                'role': str(params[3]),
                'created_at': mongo_timestamp(),
            }
            self._collection('users').update_one({'id': user_id}, {'$set': row}, upsert=True)
            self._set_sequence_at_least('users', user_id)
            return MongoCursor(lastrowid=user_id)

        if normalized == 'INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)':
            user_id = self._next_sequence('users')
            row = {
                'id': user_id,
                'email': str(params[0]).strip().lower(),
                'password_hash': str(params[1]),
                'role': str(params[2]),
                'created_at': mongo_timestamp(),
            }
            self._collection('users').insert_one(row)
            return MongoCursor(lastrowid=user_id)

        if (
            normalized
            == 'SELECT id, email, role, created_at FROM users ORDER BY created_at DESC, id DESC'
        ):
            rows = list(
                self._collection('users')
                .find({}, {'_id': 0, 'id': 1, 'email': 1, 'role': 1, 'created_at': 1})
                .sort([('created_at', -1), ('id', -1)])
            )
            return MongoCursor(rows)

        if normalized == 'SELECT COUNT(*) AS total FROM users':
            total = self._collection('users').count_documents({})
            return MongoCursor([{'total': int(total)}])

        if normalized == "DELETE FROM users WHERE id = ? AND role != 'admin'":
            self._cascade_delete_user(int(params[0]))
            return MongoCursor()

        if normalized == 'SELECT * FROM bot_profiles WHERE user_id = ?':
            row = self._collection('bot_profiles').find_one({'user_id': int(params[0])}, {'_id': 0})
            return MongoCursor([row] if row else [])

        if normalized == 'SELECT id FROM bot_profiles WHERE user_id = ?':
            row = self._collection('bot_profiles').find_one(
                {'user_id': int(params[0])}, {'_id': 0, 'id': 1}
            )
            return MongoCursor([row] if row else [])

        if (
            normalized
            == 'UPDATE bot_profiles SET bot_name = ?, personality_prompt = ?, tone = ?, description = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?'
        ):
            self._collection('bot_profiles').update_one(
                {'user_id': int(params[4])},
                {
                    '$set': {
                        'bot_name': str(params[0]),
                        'personality_prompt': str(params[1]),
                        'tone': str(params[2]),
                        'description': str(params[3]),
                        'updated_at': mongo_timestamp(),
                    }
                },
            )
            return MongoCursor()

        if (
            normalized
            == 'INSERT INTO bot_profiles (user_id, bot_name, personality_prompt, tone, description) VALUES (?, ?, ?, ?, ?)'
        ):
            profile_id = self._next_sequence('bot_profiles')
            self._collection('bot_profiles').insert_one(
                {
                    'id': profile_id,
                    'user_id': int(params[0]),
                    'bot_name': str(params[1]),
                    'personality_prompt': str(params[2]),
                    'tone': str(params[3]),
                    'description': str(params[4]),
                    'created_at': mongo_timestamp(),
                    'updated_at': mongo_timestamp(),
                }
            )
            return MongoCursor(lastrowid=profile_id)

        if normalized == 'SELECT * FROM provider_configs WHERE user_id = ?':
            row = self._collection('provider_configs').find_one(
                {'user_id': int(params[0])}, {'_id': 0}
            )
            return MongoCursor([row] if row else [])

        if normalized == 'SELECT id FROM provider_configs WHERE user_id = ?':
            row = self._collection('provider_configs').find_one(
                {'user_id': int(params[0])}, {'_id': 0, 'id': 1}
            )
            return MongoCursor([row] if row else [])

        if (
            normalized
            == 'UPDATE provider_configs SET chat_provider = ?, chat_model = ?, chat_api_key = ?, embedding_provider = ?, embedding_model = ?, embedding_api_key = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?'
        ):
            self._collection('provider_configs').update_one(
                {'user_id': int(params[6])},
                {
                    '$set': {
                        'chat_provider': str(params[0]),
                        'chat_model': str(params[1]),
                        'chat_api_key': str(params[2]),
                        'embedding_provider': str(params[3]),
                        'embedding_model': str(params[4]),
                        'embedding_api_key': str(params[5]),
                        'updated_at': mongo_timestamp(),
                    }
                },
            )
            return MongoCursor()

        if (
            normalized
            == 'INSERT INTO provider_configs ( user_id, chat_provider, chat_model, chat_api_key, embedding_provider, embedding_model, embedding_api_key ) VALUES (?, ?, ?, ?, ?, ?, ?)'
        ):
            provider_id = self._next_sequence('provider_configs')
            self._collection('provider_configs').insert_one(
                {
                    'id': provider_id,
                    'user_id': int(params[0]),
                    'chat_provider': str(params[1]),
                    'chat_model': str(params[2]),
                    'chat_api_key': str(params[3]),
                    'embedding_provider': str(params[4]),
                    'embedding_model': str(params[5]),
                    'embedding_api_key': str(params[6]),
                    'created_at': mongo_timestamp(),
                    'updated_at': mongo_timestamp(),
                }
            )
            return MongoCursor(lastrowid=provider_id)

        if (
            normalized
            == 'SELECT users.email, users.role, provider_configs.chat_provider, provider_configs.chat_model, provider_configs.embedding_provider, provider_configs.embedding_model, provider_configs.chat_api_key, provider_configs.embedding_api_key, provider_configs.updated_at FROM users LEFT JOIN provider_configs ON provider_configs.user_id = users.id ORDER BY users.created_at DESC, users.id DESC'
        ):
            provider_by_user = {
                int(item['user_id']): _strip_mongo_id(item)
                for item in self._collection('provider_configs').find({}, {'_id': 0})
            }
            rows: list[dict[str, Any]] = []
            for user in (
                self._collection('users')
                .find({}, {'_id': 0})
                .sort([('created_at', -1), ('id', -1)])
            ):
                provider = provider_by_user.get(int(user['id']), {})
                rows.append(
                    {
                        'email': user['email'],
                        'role': user['role'],
                        'chat_provider': provider.get('chat_provider'),
                        'chat_model': provider.get('chat_model'),
                        'embedding_provider': provider.get('embedding_provider'),
                        'embedding_model': provider.get('embedding_model'),
                        'chat_api_key': provider.get('chat_api_key'),
                        'embedding_api_key': provider.get('embedding_api_key'),
                        'updated_at': provider.get('updated_at'),
                    }
                )
            return MongoCursor(rows)

        if (
            normalized
            == 'SELECT * FROM uploaded_documents WHERE user_id = ? ORDER BY uploaded_at DESC, id DESC'
        ):
            rows = list(
                self._collection('uploaded_documents')
                .find({'user_id': int(params[0])}, _document_projection)
                .sort([('uploaded_at', -1), ('id', -1)])
            )
            return MongoCursor(rows)

        if (
            normalized
            == 'SELECT uploaded_documents.*, users.email FROM uploaded_documents JOIN users ON users.id = uploaded_documents.user_id ORDER BY uploaded_at DESC, uploaded_documents.id DESC'
        ):
            user_by_id = {
                int(item['id']): item['email']
                for item in self._collection('users').find({}, {'_id': 0, 'id': 1, 'email': 1})
            }
            rows: list[dict[str, Any]] = []
            for document in (
                self._collection('uploaded_documents')
                .find({}, _document_projection)
                .sort([('uploaded_at', -1), ('id', -1)])
            ):
                item = dict(document)
                item['email'] = user_by_id.get(int(document['user_id']), '')
                rows.append(item)
            return MongoCursor(rows)

        if normalized == 'SELECT * FROM uploaded_documents WHERE id = ?':
            row = self._collection('uploaded_documents').find_one(
                {'id': int(params[0])}, _document_projection
            )
            return MongoCursor([row] if row else [])

        if (
            normalized
            == 'INSERT INTO uploaded_documents ( user_id, original_filename, stored_filename, file_type, pinecone_namespace, chunk_count ) VALUES (?, ?, ?, ?, ?, 0)'
        ):
            document_id = self._next_sequence('uploaded_documents')
            self._collection('uploaded_documents').insert_one(
                {
                    'id': document_id,
                    'user_id': int(params[0]),
                    'original_filename': str(params[1]),
                    'stored_filename': str(params[2]),
                    'file_type': str(params[3]),
                    'pinecone_namespace': str(params[4]),
                    'chunk_count': 0,
                    'uploaded_at': mongo_timestamp(),
                }
            )
            return MongoCursor(lastrowid=document_id)

        if normalized == 'UPDATE uploaded_documents SET chunk_count = ? WHERE id = ?':
            self._collection('uploaded_documents').update_one(
                {'id': int(params[1])},
                {'$set': {'chunk_count': int(params[0])}},
            )
            return MongoCursor()

        if normalized == 'DELETE FROM uploaded_documents WHERE id = ?':
            self._collection('uploaded_documents').delete_one({'id': int(params[0])})
            return MongoCursor()

        if normalized == 'INSERT INTO chat_messages (user_id, role, content) VALUES (?, ?, ?)':
            message_id = self._next_sequence('chat_messages')
            self._collection('chat_messages').insert_one(
                {
                    'id': message_id,
                    'user_id': int(params[0]),
                    'role': str(params[1]),
                    'content': str(params[2]),
                    'created_at': mongo_timestamp(),
                }
            )
            return MongoCursor(lastrowid=message_id)

        if (
            normalized
            == 'SELECT id, role, content, created_at FROM chat_messages WHERE user_id = ? ORDER BY id DESC LIMIT ?'
        ):
            rows = list(
                self._collection('chat_messages')
                .find(
                    {'user_id': int(params[0])},
                    {'_id': 0, 'id': 1, 'role': 1, 'content': 1, 'created_at': 1},
                )
                .sort([('id', -1)])
                .limit(int(params[1]))
            )
            return MongoCursor(rows)

        if normalized == 'DELETE FROM chat_messages WHERE user_id = ?':
            self._collection('chat_messages').delete_many({'user_id': int(params[0])})
            return MongoCursor()

        if (
            normalized
            == 'SELECT EXISTS(SELECT 1 FROM uploaded_documents WHERE user_id = ?) AS has_documents'
        ):
            exists = (
                self._collection('uploaded_documents').count_documents(
                    {'user_id': int(params[0])}, limit=1
                )
                > 0
            )
            return MongoCursor([{'has_documents': 1 if exists else 0}])

        raise NotImplementedError(f'Unsupported MongoDB query: {normalized}')


def ensure_job_indexes(db: MongoDatabase) -> None:
    documents = db._collection('uploaded_documents')
    # Partial indexes also allow existing, unmodified legacy records.
    for keys in (
        [('job_id', 1)],
        [('user_id', 1), ('sha256', 1)],
        [('user_id', 1), ('ingestion_slot', 1)],
    ):
        documents.create_index(
            keys, unique=True, partialFilterExpression={'job_id': {'$exists': True}}
        )
    documents.create_index(
        [('phase', 1), ('lease_until', 1), ('created_at', 1)],
        partialFilterExpression={'job_id': {'$exists': True}},
    )
