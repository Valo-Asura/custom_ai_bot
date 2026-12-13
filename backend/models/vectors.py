from __future__ import annotations

import json
from hashlib import sha256
from typing import Any

from backend.models.sqlite_vectors import SQLiteVectorIndex
from backend.runtime import settings

_client_cache: Any | None = None
_index_cache: dict[str, Any] = {}
_verified_dimensions: dict[str, int] = {}


def _client() -> Any:
    global _client_cache
    from pinecone import Pinecone

    api_key = settings()['PINECONE_API_KEY']
    if not api_key:
        raise ValueError('Pinecone is not configured. Add PINECONE_API_KEY and index settings.')
    if _client_cache is None:
        _client_cache = Pinecone(api_key=api_key)
    return _client_cache


def _index() -> Any:
    if settings()['VECTOR_BACKEND'] == 'sqlite':
        return SQLiteVectorIndex()
    index_name = settings()['PINECONE_INDEX_NAME']
    if index_name not in _index_cache:
        _index_cache[index_name] = _client().Index(index_name)
    return _index_cache[index_name]


def _timeout() -> tuple[float, float]:
    return (settings()['HTTP_CONNECT_TIMEOUT_SECONDS'], settings()['HTTP_READ_TIMEOUT_SECONDS'])


def ensure_index(dimension: int) -> Any:
    if settings()['VECTOR_BACKEND'] == 'sqlite':
        return _index()
    from pinecone import ServerlessSpec

    index_name = settings()['PINECONE_INDEX_NAME']

    if _verified_dimensions.get(index_name) == int(dimension):
        return _index()

    client = _client()
    existing_indexes = client.list_indexes().names()

    if index_name not in existing_indexes:
        client.create_index(
            name=index_name,
            dimension=dimension,
            metric='cosine',
            timeout=30,
            spec=ServerlessSpec(
                cloud=settings()['PINECONE_CLOUD'],
                region=settings()['PINECONE_REGION'],
            ),
        )

    description = client.describe_index(index_name)
    actual_dimension = getattr(description, 'dimension', None)
    if isinstance(description, dict):
        actual_dimension = description.get('dimension', actual_dimension)
    if actual_dimension and int(actual_dimension) != int(dimension):
        raise ValueError(
            f'Pinecone index dimension mismatch. Expected {dimension}, found {actual_dimension}. '
            'Use a matching embedding model or a separate index.'
        )
    _verified_dimensions[index_name] = int(actual_dimension or dimension)
    return _index()


def model_namespace(user_id: int, provider: str, model: str) -> str:
    fingerprint = sha256(f'{provider}\0{model}'.encode()).hexdigest()[:24]
    return f'user_{int(user_id)}_emb_{fingerprint}'


def _write_batch(index, batch, namespace):
    result = index.upsert(vectors=batch, namespace=namespace, _request_timeout=_timeout())
    count = (
        result.get('upserted_count')
        if isinstance(result, dict)
        else getattr(result, 'upserted_count', None)
    )
    if isinstance(count, int) and count != len(batch):
        raise ValueError('The vector index did not accept the complete batch.')


def upsert_vectors(
    user_id: int,
    document_id: int,
    source_filename: str,
    chunks: list[str],
    embeddings: list[list[float]],
    *,
    offset: int = 0,
    namespace: str | None = None,
) -> str:
    if len(chunks) != len(embeddings):
        raise ValueError('Chunk count and embedding count must match before Pinecone upsert.')

    namespace = namespace or f'user_{user_id}'
    index = ensure_index(len(embeddings[0]))
    vectors = []
    for chunk_index, (chunk, embedding) in enumerate(
        zip(chunks, embeddings, strict=True), start=offset
    ):
        vectors.append(
            {
                'id': f'doc-{document_id}-chunk-{chunk_index}',
                'values': embedding,
                'metadata': {
                    'user_id': user_id,
                    'document_id': document_id,
                    'source_filename': source_filename,
                    'chunk_index': chunk_index,
                    'text': chunk,
                },
            }
        )
    # Cap the JSON request below Pinecone's 2 MB limit even with wide vectors and Unicode.
    batch, size = [], 0
    for vector in vectors:
        # Values are floats. Allow 27 bytes each for decimal/scientific notation and separators.
        vector_size = (
            64
            + len(vector['id'])
            + len(json.dumps(vector['metadata']))
            + 27 * len(vector['values'])
        )
        if vector_size > 1_900_000:
            raise ValueError('A single vector exceeds the Pinecone request limit.')
        if size + vector_size > 1_900_000:
            _write_batch(index, batch, namespace)
            batch, size = [], 0
        batch.append(vector)
        size += vector_size
    _write_batch(index, batch, namespace)
    return namespace


def indexed_batch_matches(namespace: str, document_id: int, offset: int, chunks: list[str]) -> bool:
    """Use only on retry to avoid re-embedding confirmed batches; an eventual miss is safe."""
    ids = [f'doc-{document_id}-chunk-{i}' for i in range(offset, offset + len(chunks))]
    try:
        result = _index().fetch(ids=ids, namespace=namespace, _request_timeout=_timeout())
    except Exception as exc:
        # The first execution can fail before this index exists.
        if getattr(exc, 'status', None) == 404:
            return False
        raise
    vectors = result.get('vectors', {}) if isinstance(result, dict) else result.vectors
    for id_, text in zip(ids, chunks, strict=True):
        record = vectors.get(id_)
        metadata = (
            record.get('metadata')
            if isinstance(record, dict)
            else getattr(record, 'metadata', None)
        )
        if not metadata or metadata.get('text') != text:
            return False
    return True


def query_vectors(
    namespace: str, vector: list[float], top_k: int = 4, *, document_ids: list[int] | None = None
) -> list[dict[str, Any]]:
    if document_ids == []:
        return []
    filters = {'filter': {'document_id': {'$in': document_ids}}} if document_ids is not None else {}
    response = _index().query(
        namespace=namespace,
        vector=vector,
        top_k=top_k,
        include_metadata=True,
        _request_timeout=_timeout(),
        **filters,
    )
    matches = getattr(response, 'matches', None)
    if matches is None and isinstance(response, dict):
        matches = response.get('matches', [])

    items: list[dict[str, Any]] = []
    for match in matches or []:
        metadata = getattr(match, 'metadata', None)
        score = getattr(match, 'score', None)
        if isinstance(match, dict):
            metadata = match.get('metadata', metadata)
            score = match.get('score', score)
        items.append({'metadata': metadata or {}, 'score': score or 0.0})
    return items


def delete_document_vectors(
    user_id: int, document_id: int, *, namespace: str | None = None
) -> None:
    # A single metadata-scoped operation also covers interrupted batches and eventual list consistency.
    namespace = namespace or f'user_{user_id}'
    try:
        _index().delete(
            filter={'document_id': {'$eq': document_id}},
            namespace=namespace,
            _request_timeout=_timeout(),
        )
    except Exception as exc:
        if getattr(exc, 'status', None) == 404:
            return
        raise ValueError(
            'Unable to remove document vectors. Check the vector service and retry deletion.'
        ) from exc


def delete_namespace(user_id: int) -> None:
    try:
        _index().delete(delete_all=True, namespace=f'user_{user_id}', _request_timeout=_timeout())
    except Exception:
        return


def pinecone_health(check_remote: bool = False) -> dict[str, str]:
    if settings()['VECTOR_BACKEND'] == 'sqlite':
        return {'status': 'ok', 'message': 'Local SQLite vector index configured'}
    if not settings()['PINECONE_API_KEY']:
        return {'status': 'missing', 'message': 'Pinecone configured or missing: missing API key'}
    if not check_remote:
        return {'status': 'ok', 'message': 'Pinecone configured'}
    try:
        client = _client()
        index_name = settings()['PINECONE_INDEX_NAME']
        exists = index_name in client.list_indexes().names()
        message = (
            'Pinecone configured'
            if exists
            else 'Pinecone configured, index will be created on first upload'
        )
        return {'status': 'ok', 'message': message}
    except Exception as exc:  # pragma: no cover - defensive health path
        return {'status': 'error', 'message': f'Pinecone error: {exc}'}
