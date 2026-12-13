"""Small, exact vector index for a single-host SQLite deployment."""

from array import array
from heapq import nlargest
from math import sqrt

from backend.database.connection import get_db


def _norm(values):
    return sqrt(sum(value * value for value in values))


def _decode(data):
    values = array('f')
    values.frombytes(data)
    return values


def _metadata(row):
    return {
        key: row[key]
        for key in ('user_id', 'document_id', 'source_filename', 'chunk_index', 'text')
    }


class SQLiteVectorIndex:
    def upsert(self, vectors, namespace, **_):
        db = get_db()
        with db:
            db.executemany(
                """INSERT INTO local_vectors
                   (namespace, vector_id, user_id, document_id, source_filename, chunk_index, text, embedding)
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                   ON CONFLICT(namespace, vector_id) DO UPDATE SET
                       source_filename=excluded.source_filename, text=excluded.text, embedding=excluded.embedding""",
                [
                    (
                        namespace,
                        vector['id'],
                        *(
                            vector['metadata'][key]
                            for key in (
                                'user_id',
                                'document_id',
                                'source_filename',
                                'chunk_index',
                                'text',
                            )
                        ),
                        array('f', vector['values']).tobytes(),
                    )
                    for vector in vectors
                ],
            )

    def fetch(self, ids, namespace, **_):
        if not ids:
            return {'vectors': {}}
        slots = ','.join('?' for _ in ids)
        rows = get_db().execute(
            f'SELECT * FROM local_vectors WHERE namespace=? AND vector_id IN ({slots})',
            (namespace, *ids),
        )
        return {'vectors': {row['vector_id']: {'metadata': _metadata(row)} for row in rows}}

    def query(self, namespace, vector, top_k, filter=None, **_):
        allowed = (filter or {}).get('document_id', {}).get('$in', [])
        query_norm = _norm(vector)
        if not allowed or not query_norm:
            return {'matches': []}
        ids = ','.join('?' for _ in allowed)
        rows = get_db().execute(
            f'SELECT * FROM local_vectors WHERE namespace=? AND document_id IN ({ids})',
            (namespace, *allowed),
        )

        def matches():
            for row in rows:
                values = _decode(row['embedding'])
                norm = _norm(values)
                if norm and len(values) == len(vector):
                    score = sum(a * b for a, b in zip(values, vector, strict=True)) / (
                        norm * query_norm
                    )
                    yield {'score': score, 'metadata': _metadata(row)}

        return {'matches': nlargest(top_k, matches(), key=lambda match: match['score'])}

    def delete(self, namespace, filter=None, delete_all=False, **_):
        db = get_db()
        with db:
            if delete_all:
                db.execute('DELETE FROM local_vectors WHERE namespace=?', (namespace,))
            elif filter and 'document_id' in filter:
                db.execute(
                    'DELETE FROM local_vectors WHERE namespace=? AND document_id=?',
                    (namespace, filter['document_id']['$eq']),
                )
