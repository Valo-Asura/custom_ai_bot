from __future__ import annotations

import logging
import random
import re
import time
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from functools import lru_cache
from threading import local
from typing import Any

import requests

from backend.runtime import settings

_connections = local()
log = logging.getLogger(__name__)


def _http() -> requests.Session:
    if not hasattr(_connections, 'session'):
        _connections.session = requests.Session()
    return _connections.session


def _timeout(*, local: bool = False) -> tuple[float, float]:
    read_timeout = (
        settings()['LOCAL_HTTP_READ_TIMEOUT_SECONDS']
        if local
        else settings()['HTTP_READ_TIMEOUT_SECONDS']
    )
    return (settings()['HTTP_CONNECT_TIMEOUT_SECONDS'], read_timeout)


def _reject_local_provider_on_vercel(provider: str) -> None:
    if settings().get('IS_VERCEL'):
        raise ValueError(
            f'{provider} runs locally and cannot be reached from Vercel. Choose Gemini, Pinecone, or Hugging Face embeddings.'
        )


def _normalize_embedding(vector: Any) -> list[float]:
    return [float(value) for value in list(vector)]


def _embed_with_ollama(model: str, texts: list[str]) -> list[list[float]]:
    _reject_local_provider_on_vercel('Ollama')
    response = _http().post(
        f'{settings()["OLLAMA_BASE_URL"]}/api/embed',
        json={'model': model, 'input': texts},
        timeout=_timeout(local=True),
    )
    response.raise_for_status()
    data = response.json()
    embeddings = data.get('embeddings') or []
    if not embeddings and data.get('embedding'):
        embeddings = [data['embedding']]
    return [_normalize_embedding(item) for item in embeddings]


def _embed_with_gemini(
    model: str, api_key: str, texts: list[str], attempts: int
) -> list[list[float]]:
    if not api_key:
        raise ValueError('Google API key is required for Gemini embeddings.')

    endpoint = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:batchEmbedContents'
    payload = {
        'requests': [
            {
                'model': f'models/{model}',
                'content': {'parts': [{'text': text}]},
            }
            for text in texts
        ]
    }
    response = None
    for attempt in range(attempts):
        response = _http().post(
            endpoint,
            headers={'x-goog-api-key': api_key},
            json=payload,
            timeout=_timeout(),
            allow_redirects=False,
        )
        if response.status_code not in {429, 503} or attempt + 1 == attempts:
            break
        time.sleep(_gemini_retry_delay(response, attempt))

    assert response is not None
    try:
        response.raise_for_status()
    except requests.exceptions.HTTPError as exc:
        if exc.response is not None and exc.response.status_code == 404:
            raise ValueError(
                f"The model '{model}' was not found. Please verify your Gemini API key has access to this model or try a different one."
            )
        if exc.response is not None and exc.response.status_code == 429:
            detail = _gemini_error_message(exc.response)
            detail_text = f' Google detail: {detail}' if detail else ''
            raise ValueError(
                'Gemini embedding quota/rate limit reached (429 RESOURCE_EXHAUSTED). '
                'Wait and retry, or check this project’s model limits and usage in Google AI Studio. '
                'If its daily quota is exhausted, retries will not help until the quota resets.'
                f'{detail_text}'
            ) from exc
        raise ValueError('Gemini rejected the embedding request.') from exc
    data = response.json()
    return [_normalize_embedding(item['values']) for item in data.get('embeddings', [])]


def _gemini_error_message(response: requests.Response) -> str:
    try:
        error = response.json().get('error', {})
        if isinstance(error, dict):
            return str(error.get('message') or '')[:400]
    except (ValueError, AttributeError):
        pass
    return ''


def _gemini_retry_delay(response: requests.Response, attempt: int) -> float:
    delay: float | None = None
    retry_after = response.headers.get('Retry-After', '').strip()
    if retry_after:
        try:
            delay = float(retry_after)
        except ValueError:
            try:
                retry_at = parsedate_to_datetime(retry_after)
                if retry_at.tzinfo is None:
                    retry_at = retry_at.replace(tzinfo=timezone.utc)
                delay = (retry_at - datetime.now(timezone.utc)).total_seconds()
            except (TypeError, ValueError, OverflowError):
                pass

    if delay is None:
        try:
            details = response.json().get('error', {}).get('details', [])
            for item in details:
                retry_delay = item.get('retryDelay') if isinstance(item, dict) else None
                if retry_delay:
                    match = re.fullmatch(r'([0-9]+(?:\.[0-9]+)?)s', str(retry_delay).strip())
                    if match:
                        delay = float(match.group(1))
                        break
        except (ValueError, AttributeError, TypeError):
            pass

    if delay is None:
        delay = 2**attempt
    return max(0.0, min(delay, 4.0)) + random.uniform(0.0, 0.25)


def _embed_with_huggingface(model: str, api_key: str | None, texts: list[str]) -> list[list[float]]:
    from huggingface_hub import InferenceClient

    if api_key:
        client = InferenceClient(api_key=api_key, timeout=_timeout()[1])
        embeddings: list[list[float]] = []
        for text in texts:
            vector = client.feature_extraction(text, model=model)
            embeddings.append(_normalize_embedding(vector))
        return embeddings
    if settings().get('IS_VERCEL'):
        raise ValueError('A Hugging Face API key is required for hosted embeddings on Vercel.')
    return _embed_with_sentence_transformers(model, texts)


@lru_cache(maxsize=1)
def _local_encoder(model: str):
    _reject_local_provider_on_vercel('sentence-transformers')
    try:
        from sentence_transformers import SentenceTransformer
    except ImportError as exc:
        raise ValueError(
            'sentence-transformers is optional and not installed. '
            'Install it locally if you want the local embedding fallback.'
        ) from exc

    selected_model = model or 'sentence-transformers/all-MiniLM-L6-v2'
    return SentenceTransformer(selected_model)


def _embed_with_sentence_transformers(model: str, texts: list[str]) -> list[list[float]]:
    encoder = _local_encoder(model)
    result = encoder.encode(texts)
    return [_normalize_embedding(item) for item in result]


def _embed_with_pinecone(
    model: str, api_key: str | None, texts: list[str], input_type: str
) -> list[list[float]]:
    resolved_key = api_key or settings()['PINECONE_API_KEY']
    if not resolved_key:
        raise ValueError('Pinecone API key is required for Pinecone-hosted embeddings.')
    response = _http().post(
        'https://api.pinecone.io/embed',
        headers={'Api-Key': resolved_key, 'X-Pinecone-Api-Version': '2025-10'},
        json={
            'model': model,
            'inputs': [{'text': text} for text in texts],
            'parameters': {'input_type': input_type, 'truncate': 'END'},
        },
        timeout=_timeout(),
        allow_redirects=False,
    )
    if response.status_code != 200:
        response.raise_for_status()
        raise ValueError('Unexpected Pinecone embedding response.')
    data = response.json()
    tokens = (data.get('usage') or {}).get('total_tokens')
    if type(tokens) is int:
        log.info('embedding_usage provider=pinecone input_tokens=%d', tokens)
    return [_normalize_embedding(item['values']) for item in data.get('data', [])]


@lru_cache(maxsize=2)
def _fastembed_model(model: str, cache_dir: str):
    _reject_local_provider_on_vercel('FastEmbed')
    try:
        from fastembed import TextEmbedding
    except ImportError as exc:
        raise ValueError('Install requirements-local.txt to use FastEmbed.') from exc
    return TextEmbedding(model_name=model, cache_dir=cache_dir, threads=2)


def embed_texts(
    provider: str,
    model: str,
    api_key: str | None,
    texts: list[str],
    *,
    attempts: int = 3,
    input_type: str = 'passage',
) -> list[list[float]]:
    if not texts:
        return []

    provider_name = (provider or '').strip().lower()
    model_name = model.strip()

    if provider_name == 'fastembed':
        encoder = _fastembed_model(model_name, settings()['FASTEMBED_CACHE_DIR'])
        result = (
            encoder.query_embed(texts) if input_type == 'query' else encoder.passage_embed(texts)
        )
        return [_normalize_embedding(item) for item in result]
    if provider_name == 'ollama':
        return _embed_with_ollama(model_name, texts)
    if provider_name in {'gemini', 'google', 'google-gemini'}:
        return _embed_with_gemini(
            model_name,
            api_key or settings().get('GEMINI_API_KEY', settings().get('GOOGLE_API_KEY')),
            texts,
            attempts,
        )
    if provider_name in {'huggingface', 'hf'}:
        return _embed_with_huggingface(
            model_name, api_key or settings()['HUGGINGFACE_API_KEY'], texts
        )
    if provider_name in {'sentence-transformers', 'local'}:
        return _embed_with_sentence_transformers(model_name, texts)
    if provider_name == 'pinecone':
        return _embed_with_pinecone(model_name, api_key, texts, input_type)

    raise ValueError(f'Unsupported embedding provider: {provider}')
