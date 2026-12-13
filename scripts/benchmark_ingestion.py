"""Compare synchronous and background FastAPI uploads with isolated SQLite and deterministic, offline provider doubles."""

import argparse
import asyncio
import io
import json
import os
import statistics
import subprocess
import sys
import tempfile
import time
import tracemalloc
from contextlib import ExitStack
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]


def fixture(paragraphs):
    return '\n\n'.join(
        f'Section {i}. The observatory uses a cobalt calibration lamp. '
        + 'The telescope operator logs each reading for the evening shift. ' * 8
        for i in range(paragraphs)
    ).encode()


class Providers:
    """No network access. Count real batches and allocate float vectors of fixed width."""

    def __init__(self, delay):
        self.delay = delay
        self.embeddings = self.upserts = self.chunks = 0
        self.embed_time = self.index_time = self.query_time = 0.0
        self.passages = {}

    def embed(self, provider, model, api_key, texts, **kwargs):
        start = time.perf_counter()
        time.sleep(self.delay)
        vectors = [[float(i % 11) for i in range(384)] for _ in texts]
        self.embed_time += time.perf_counter() - start
        self.embeddings += 1
        return vectors

    def upsert(self, vectors, namespace, **kwargs):
        start = time.perf_counter()
        time.sleep(self.delay)
        self.chunks += len(vectors)
        self.upserts += 1
        # Discard vector payloads as an external vector service would.
        for v in vectors:
            self.passages[(namespace, v['id'])] = v['metadata']
        self.index_time += time.perf_counter() - start

    def query(self, namespace, top_k, **kwargs):
        started = time.perf_counter()
        time.sleep(self.delay)
        result = {
            'matches': [
                {'metadata': meta, 'score': 1.0}
                for (ns, _), meta in self.passages.items()
                if ns == namespace
            ][:top_k]
        }
        self.query_time += time.perf_counter() - started
        return result


def measure(args):
    sys.path.insert(0, str(ROOT))
    from fastapi.testclient import TestClient

    from app import app
    from backend.database.connection import database_scope
    from backend.features.documents.chunking import split_text
    from backend.features.documents.repository import list_user_documents

    data = fixture(args.paragraphs)
    providers = Providers(args.delay_ms / 1000)
    with database_scope(app.state.settings):
        split_text('Warm the splitter import cache.')
    with ExitStack() as stack:
        client = stack.enter_context(TestClient(app, follow_redirects=False))
        login = client.post(
            '/login', data={'email': 'benchmark@example.test', 'password': 'benchmark-password'}
        )
        assert login.status_code == 302, login.status_code
        stack.enter_context(
            patch('backend.features.documents.service.embed_texts', new=providers.embed)
        )
        stack.enter_context(patch('backend.models.vectors.ensure_index', return_value=providers))
        stack.enter_context(patch('backend.models.vectors._index', return_value=providers))
        stack.enter_context(patch('backend.services.rag.embed_texts', new=providers.embed))
        stack.enter_context(patch('backend.services.rag.generate_response', return_value='cobalt'))
        if args.variant == 'worker':
            stack.enter_context(
                patch('backend.features.documents.indexing.embed_texts', new=providers.embed)
            )

        tracemalloc.start()
        start = time.perf_counter()
        response = client.post(
            '/upload' if args.variant == 'synchronous' else '/api/documents/upload',
            files={'document': ('observatory.txt', io.BytesIO(data))},
        )
        acknowledged = time.perf_counter() - start
        if args.variant == 'worker':
            run_local_worker(response, app, client)
        with database_scope(app.state.settings):
            docs = list_user_documents(1)
            assert len(docs) == 1 and docs[0]['chunk_count'] == providers.chunks > 0, (
                response.status_code
            )
        total = time.perf_counter() - start
        _, peak = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        requests = providers.embeddings
        ingestion_embedding_time = providers.embed_time
        started_chat = time.perf_counter()
        answer = client.post(
            '/chat/send', json={'message': 'Which calibration lamp does the observatory use?'}
        )
        assert answer.json() and answer.json().get('context_count', 0) > 0, answer.status_code
        chat = time.perf_counter() - started_chat
    return {
        'ack_ms': acknowledged * 1000,
        'total_ms': total * 1000,
        'docs_per_min': 60 / total,
        'chunks': providers.chunks,
        'embedding_calls': requests,
        'upsert_calls': providers.upserts,
        'embed_chunks_per_s': providers.chunks / ingestion_embedding_time,
        'index_chunks_per_s': providers.chunks / providers.index_time,
        'peak_python_mib': peak / 1024**2,
        'chat_ms': chat * 1000,
        'query_provider_ms': (
            providers.query_time + providers.embed_time - ingestion_embedding_time
        )
        * 1000,
    }


def run_local_worker(response, app, client):
    from backend.workers.ingestion import process_once

    assert response.status_code == 202, response.text
    job_id = response.json()['job']['job_id']
    assert asyncio.run(process_once(app.state.settings))
    status = client.get(f'/api/documents/jobs/{job_id}')
    assert status.json()['job']['status'] == 'READY', status.json()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--paragraphs', type=int, default=240)
    parser.add_argument('--delay-ms', type=float, default=5)
    parser.add_argument('--runs', type=int, default=3)
    parser.add_argument('--variant', choices=['synchronous', 'worker'])
    args = parser.parse_args()
    if args.variant:
        print(json.dumps(measure(args)))
        return
    with tempfile.TemporaryDirectory() as tmp:
        for variant in ('synchronous', 'worker'):
            runs = []
            for i in range(args.runs):
                run_dir = Path(tmp) / f'{variant}-{i}'
                run_dir.mkdir()
                env = dict(
                    os.environ,
                    DATABASE_PATH=str(run_dir / 'db'),
                    UPLOAD_FOLDER=str(run_dir / 'uploads'),
                    MONGODB_URI='',
                    DATABASE_URL='',
                    VERCEL='',
                    BACKGROUND_INGESTION=str(variant == 'worker'),
                    APP_SECRET_KEY='b' * 40,
                    ADMIN_EMAIL='benchmark@example.test',
                    ADMIN_PASSWORD='benchmark-password',
                    VECTOR_BACKEND='pinecone',
                )
                out = subprocess.check_output(
                    [
                        sys.executable,
                        __file__,
                        '--variant',
                        variant,
                        '--paragraphs',
                        str(args.paragraphs),
                        '--delay-ms',
                        str(args.delay_ms),
                    ],
                    env=env,
                )
                runs.append(json.loads(out))
            print(
                variant,
                {key: round(statistics.median(row[key] for row in runs), 2) for key in runs[0]},
            )


if __name__ == '__main__':
    main()
