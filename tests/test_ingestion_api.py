from __future__ import annotations

import asyncio
import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase
from unittest.mock import patch

import httpx
from cryptography.fernet import Fernet
from fastapi.testclient import TestClient

from backend.application import create_app
from backend.config import Config
from backend.database.connection import database_scope
from backend.features.documents import jobs as store
from backend.models.messages import list_chat_messages
from backend.services.auth import register_user
from backend.workers.ingestion import process_once


class IngestionAPITests(TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)

        class TestConfig(Config):
            TESTING = True
            PROVIDER_ENCRYPTION_KEY = Fernet.generate_key()
            DATABASE_PATH = root / 'app.db'
            UPLOAD_FOLDER = root / 'uploads'
            MONGODB_URI = ''
            VECTOR_BACKEND = 'pinecone'
            DEFAULT_EMBEDDING_PROVIDER = 'gemini'
            DEFAULT_EMBEDDING_MODEL = 'gemini-embedding-001'
            ADMIN_EMAIL = 'admin@example.test'
            ADMIN_PASSWORD = 'test-password'
            IS_VERCEL = False
            BACKGROUND_INGESTION = CHAT_STREAM_ENABLED = True
            SECRET_KEY = 's' * 40

        self.app = create_app(TestConfig)
        self.client = self.enterContext(TestClient(self.app, follow_redirects=False))
        with database_scope(self.app.state.settings):
            self.second_user = register_user('second@example.test', 'local-testing')
        self.login(self.client, 1)

    def login(self, client, user_id):
        email = 'admin@example.test' if user_id == 1 else 'second@example.test'
        password = 'test-password' if user_id == 1 else 'local-testing'
        self.assertEqual(
            client.post('/login', data={'email': email, 'password': password}).status_code, 302
        )

    def upload(
        self, client=None, raw=b'Cobalt is the calibration lamp.', filename='calibration.txt'
    ):
        return (client or self.client).post(
            '/api/documents/upload', files={'document': (filename, io.BytesIO(raw))}
        )

    def public(self, job):
        return self.client.get('/api/documents/jobs/' + job['job_id']).json()['job']

    def run_processor(self):
        return asyncio.run(process_once(self.app.state.settings))

    def test_upload_validation_auth_and_deduplication(self):
        anonymous = self.enterContext(TestClient(self.app, follow_redirects=False))
        self.assertEqual(self.upload(anonymous).status_code, 401)
        self.assertEqual(self.upload(raw=b'bad pdf', filename='bad.pdf').status_code, 400)
        self.assertEqual(self.upload(raw=b'invalid\x00text').status_code, 400)
        self.assertEqual(self.upload(filename='../escape.txt').status_code, 400)
        self.assertEqual(
            self.client.post(
                '/api/documents/upload', headers={'Origin': 'https://untrusted.test'}
            ).status_code,
            403,
        )
        response = self.upload()
        self.assertEqual(response.status_code, 202)
        job = response.json()['job']
        self.assertEqual(job['status'], 'QUEUED')
        self.assertEqual(
            self.upload(filename='different.txt').json()['job']['job_id'], job['job_id']
        )
        self.login(anonymous, self.second_user)
        self.assertEqual(anonymous.get('/api/documents/jobs/' + job['job_id']).status_code, 404)
        self.assertEqual(
            anonymous.post('/api/documents/jobs/' + job['job_id'] + '/retry').status_code, 404
        )
        self.assertEqual(self.upload(anonymous).status_code, 202)

    def test_worker_publication_and_existing_chat(self):
        job = self.upload().json()['job']
        with patch('backend.services.rag.generate_response', return_value='Before indexing.'):
            response = self.client.post('/chat/send', json={'message': 'What is the lamp?'})
        self.assertEqual(response.json()['context_count'], 0)
        with (
            patch('backend.features.documents.indexing.embed_texts', return_value=[[1.0, 2.0]]),
            patch('backend.features.documents.indexing.upsert_vectors'),
        ):
            self.assertTrue(self.run_processor())
        self.assertEqual(self.public(job)['status'], 'READY')
        with patch('backend.features.documents.service.delete_document_vectors') as delete:
            response = self.client.post('/upload/documents/' + str(job['document_id']) + '/delete')
        self.assertEqual(response.status_code, 302)
        delete.assert_called_once()
        self.assertEqual(self.client.get('/api/documents/jobs/' + job['job_id']).status_code, 404)

    def test_provider_and_index_failure_retry(self):
        job = self.upload().json()['job']
        with patch(
            'backend.features.documents.indexing.embed_texts',
            side_effect=ValueError('secret should never be included'),
        ):
            self.assertTrue(self.run_processor())
        failed = self.public(job)
        self.assertEqual(failed['error_code'], 'embedding_failed')
        self.assertNotIn('secret', failed['error_message'])
        response = self.client.post('/api/documents/jobs/' + job['job_id'] + '/retry')
        self.assertEqual(response.status_code, 202)
        self.assertNotEqual(response.json()['job']['request_id'], job['request_id'])
        with (
            patch('backend.features.documents.indexing.embed_texts', return_value=[[1.0, 2.0]]),
            patch(
                'backend.features.documents.indexing.upsert_vectors',
                side_effect=ValueError('unsafe error'),
            ),
        ):
            self.assertTrue(self.run_processor())
        self.assertEqual(self.public(job)['error_code'], 'indexing_failed')

    def test_streaming_and_incomplete_response(self):
        stream_headers = {'Accept': 'application/x-ndjson'}
        with patch(
            'backend.services.rag.stream_response',
            return_value=iter([('co', {}), ('balt', {}), ('', {'completion_tokens': 2})]),
        ):
            response = self.client.post(
                '/chat/send', json={'message': 'Which lamp?'}, headers=stream_headers
            )
            events = [json.loads(line) for line in response.content.splitlines()]
        self.assertEqual(
            events, [{'delta': 'co'}, {'delta': 'balt'}, {'done': True, 'context_count': 0}]
        )

        def interrupted(**kwargs):
            yield 'partial', {}
            raise ValueError('interrupted')

        with patch('backend.services.rag.stream_response', side_effect=interrupted):
            response = self.client.post(
                '/chat/send', json={'message': 'Which lamp?'}, headers=stream_headers
            )
            self.assertIn('error', json.loads(response.content.splitlines()[-1]))
        with database_scope(self.app.state.settings):
            self.assertEqual(
                [m['content'] for m in list_chat_messages(1)], ['Which lamp?', 'cobalt']
            )

    def test_partial_index_resume_reuses_recorded_batch(self):
        self.app.state.settings.update(
            CHUNK_SIZE=12, CHUNK_OVERLAP=0, EMBEDDING_BATCH_SIZE=1, VECTOR_UPSERT_BATCH_SIZE=1
        )
        job = self.upload(raw=b'firstpart\n\nsecondpart').json()['job']
        indexed = {}
        embedded = []

        class Index:
            def upsert(self, vectors, namespace, **kwargs):
                for row in vectors:
                    if row['metadata']['chunk_index'] == 1 and not indexed.get('retrying'):
                        error = httpx.HTTPStatusError(
                            'upstream failure',
                            request=httpx.Request('POST', 'https://example.test'),
                            response=httpx.Response(503),
                        )
                        raise error
                    indexed[row['id']] = row

            def fetch(self, ids, namespace, **kwargs):
                return {'vectors': {key: indexed[key] for key in ids if key in indexed}}

        def embed(**kwargs):
            embedded.extend(kwargs['texts'])
            return [[1.0, 2.0] for _ in kwargs['texts']]

        index = Index()
        with (
            patch('backend.features.documents.indexing.embed_texts', side_effect=embed),
            patch('backend.models.vectors._index', return_value=index),
            patch('backend.models.vectors.ensure_index', return_value=index),
            patch('backend.features.documents.jobs._delay', return_value=0),
        ):
            self.assertTrue(self.run_processor())
            self.assertEqual(self.public(job)['status'], 'QUEUED')
            self.assertEqual(self.public(job)['chunk_count'], 0)
            indexed['retrying'] = True
            self.assertTrue(self.run_processor())
        self.assertEqual(self.public(job)['chunk_count'], 2)
        self.assertEqual(embedded, ['firstpart', 'secondpart', 'secondpart'])

    def test_docx_and_pdf_upload(self):
        from docx import Document
        from pypdf import PdfWriter
        from pypdf.generic import DecodedStreamObject, DictionaryObject, NameObject

        word = Document()
        word.add_paragraph('Cobalt calibration lamp')
        docx_bytes = io.BytesIO()
        word.save(docx_bytes)

        pdf = PdfWriter()
        page = pdf.add_blank_page(300, 300)
        name = NameObject
        font = DictionaryObject(
            {
                name('/Type'): name('/Font'),
                name('/Subtype'): name('/Type1'),
                name('/BaseFont'): name('/Helvetica'),
            }
        )
        page[name('/Resources')] = DictionaryObject(
            {name('/Font'): DictionaryObject({name('/F1'): font})}
        )
        contents = DecodedStreamObject()
        contents.set_data(b'BT /F1 12 Tf 20 250 Td (Cobalt calibration lamp) Tj ET')
        page.replace_contents(contents)
        pdf_bytes = io.BytesIO()
        pdf.write(pdf_bytes)

        for mime, filename, data in [
            (
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'notes.docx',
                docx_bytes,
            ),
            ('application/pdf', 'notes.pdf', pdf_bytes),
        ]:
            with self.subTest(filename=filename):
                response = self.client.post(
                    '/api/documents/upload',
                    files={'document': (filename, io.BytesIO(data.getvalue()), mime)},
                )
                self.assertEqual(response.status_code, 202)
                job = response.json()['job']
                with (
                    patch(
                        'backend.features.documents.indexing.embed_texts', return_value=[[1.0, 2.0]]
                    ) as embed,
                    patch('backend.features.documents.indexing.upsert_vectors'),
                ):
                    self.assertTrue(self.run_processor())
                self.assertEqual(embed.call_args.kwargs['texts'], ['Cobalt calibration lamp'])
                self.assertEqual(self.public(job)['status'], 'READY')

    def test_retrieval_filters_partial_and_different_model_documents(self):
        ready = self.upload().json()['job']
        with (
            patch('backend.features.documents.indexing.embed_texts', return_value=[[1.0, 2.0]]),
            patch('backend.features.documents.indexing.upsert_vectors'),
        ):
            self.assertTrue(self.run_processor())
        pending = self.upload(raw=b'A pending document.').json()['job']
        matches = [
            {
                'score': 1,
                'metadata': {
                    'document_id': pending['document_id'],
                    'chunk_index': 0,
                    'text': 'Hidden',
                },
            },
            {
                'score': 0.9,
                'metadata': {
                    'document_id': ready['document_id'],
                    'chunk_index': 0,
                    'text': 'Cobalt',
                },
            },
            {
                'score': 0.8,
                'metadata': {
                    'document_id': ready['document_id'],
                    'chunk_index': 0,
                    'text': 'Cobalt',
                },
            },
        ]
        with (
            patch('backend.services.rag.embed_texts', return_value=[[1.0, 2.0]]),
            patch('backend.services.rag.query_vectors', return_value=matches) as query,
            patch('backend.services.rag.generate_response', return_value='Cobalt') as generate,
        ):
            result = self.client.post('/chat/send', json={'message': 'Which lamp?'})
            self.assertEqual(result.json()['context_count'], 1)
            self.assertEqual(query.call_args.kwargs['document_ids'], [ready['document_id']])
            self.assertEqual(
                json.loads(generate.call_args.kwargs['user_prompt'])['document_excerpts'],
                ['Cobalt'],
            )
            self.app.state.settings['DEFAULT_EMBEDDING_MODEL'] = 'different-model'
            result = self.client.post('/chat/send', json={'message': 'What about another model?'})
            self.assertEqual(result.json()['context_count'], 0)
            self.assertEqual(query.call_count, 1)

    def test_feature_disabled_keeps_legacy_upload(self):
        self.app.state.settings['BACKGROUND_INGESTION'] = False
        self.assertEqual(self.upload().status_code, 404)
        with (
            patch('backend.features.documents.service.embed_texts', return_value=[[1.0, 2.0]]),
            patch('backend.features.documents.service.upsert_vectors') as upsert,
        ):
            response = self.client.post(
                '/upload', files={'document': ('legacy.txt', io.BytesIO(b'Legacy fixture'))}
            )
        self.assertEqual(response.status_code, 302)
        upsert.assert_called_once()
        with database_scope(self.app.state.settings):
            self.assertEqual(store.list_jobs(1), [])

    def test_sqlite_index_publishes_and_retrieves_only_ready_vectors(self):
        self.app.state.settings['VECTOR_BACKEND'] = 'sqlite'
        job = self.upload().json()['job']
        from backend.services.rag import prepare_chat

        with patch('backend.services.rag.embed_texts', return_value=[[1.0, 2.0]]):
            with database_scope(self.app.state.settings):
                self.assertEqual(prepare_chat(1, 'Which lamp?')[1], [])
            with patch(
                'backend.features.documents.indexing.embed_texts', return_value=[[1.0, 2.0]]
            ):
                self.assertTrue(self.run_processor())
            with database_scope(self.app.state.settings):
                self.assertEqual(
                    prepare_chat(1, 'Which lamp?')[1], ['Cobalt is the calibration lamp.']
                )
        response = self.client.post('/upload/documents/' + str(job['document_id']) + '/delete')
        self.assertEqual(response.status_code, 302)
        with database_scope(self.app.state.settings):
            from backend.database.connection import get_db

            self.assertEqual(
                get_db().execute('SELECT COUNT(*) FROM local_vectors').fetchone()[0], 0
            )

    def test_partial_sync_index_rolls_back_or_preserves_cleanup_record(self):
        from unittest.mock import Mock

        from backend.features.documents.repository import list_user_documents

        self.app.state.settings['BACKGROUND_INGESTION'] = False
        index = Mock()
        for cleanup_fails in [False, True]:
            index.reset_mock()
            index.upsert.side_effect = [None, ValueError('simulated second batch failure')]
            index.delete.side_effect = ValueError() if cleanup_fails else None
            with (
                patch(
                    'backend.features.documents.service.split_text', return_value=['sample'] * 36
                ),
                patch(
                    'backend.features.documents.service.embed_texts',
                    return_value=[[0.0] * 3072] * 36,
                ),
                patch('backend.models.vectors.ensure_index', return_value=index),
                patch('backend.models.vectors._index', return_value=index),
            ):
                self.client.post(
                    '/upload', files={'document': ('a.txt', b'valid text', 'text/plain')}
                )
                self.assertEqual(index.upsert.call_count, 2)
                index.delete.assert_called_once()
                with database_scope(self.app.state.settings):
                    docs = list_user_documents(1)
                    if cleanup_fails:
                        self.assertEqual(docs[0]['chunk_count'], 0)
                        index.delete.side_effect = None
                        self.client.post(f'/upload/documents/{docs[0]["id"]}/delete')
                    self.assertEqual(list_user_documents(1), [])

    def test_same_file_model_change_reindexes_and_retrieves(self):
        self.app.state.settings['VECTOR_BACKEND'] = 'sqlite'
        with (
            patch('backend.features.documents.indexing.embed_texts', return_value=[[1.0, 0.0]]),
            patch('backend.services.rag.embed_texts', return_value=[[1.0, 0.0]]),
            patch('backend.services.rag.generate_response', return_value='Cobalt'),
        ):
            job = self.upload().json()['job']
            self.run_processor()
            self.app.state.settings['DEFAULT_EMBEDDING_MODEL'] = 'next-model'
            self.assertTrue(self.public(job)['needs_reindex'])
            replacement = self.upload()
            self.assertEqual(replacement.status_code, 202)
            self.assertFalse(replacement.json()['duplicate'])
            self.assertTrue(self.upload().json()['duplicate'])
            self.assertEqual(self.public(job)['status'], 'QUEUED')
            self.run_processor()
            self.assertEqual(self.public(job)['status'], 'READY')
            self.assertFalse(self.public(job)['needs_reindex'])
            self.assertEqual(
                self.client.post('/chat/send', json={'message': 'Which lamp?'}).json()[
                    'context_count'
                ],
                1,
            )
            with database_scope(self.app.state.settings):
                from backend.database.connection import get_db

                self.assertEqual(
                    get_db().execute('SELECT count(*) FROM local_vectors').fetchone()[0], 1
                )

    def test_readiness_and_queue_delay(self):
        import time

        from backend.workers.ingestion import call_recovery

        self.app.state.settings['VECTOR_BACKEND'] = 'sqlite'
        self.assertEqual(self.client.get('/readyz').status_code, 503)
        self.assertEqual(self.client.get('/healthz').status_code, 200)
        asyncio.run(call_recovery(self.app.state.settings))
        self.assertEqual(self.client.get('/readyz').status_code, 200)
        job = self.upload().json()['job']
        with patch('backend.features.documents.monitoring.time', return_value=time.time() + 100):
            self.assertTrue(self.public(job)['delayed'])
            self.assertEqual(self.client.get('/readyz').status_code, 503)
        self.app.state.settings['BACKGROUND_INGESTION'] = False
        self.assertEqual(self.client.get('/readyz').status_code, 200)

    def test_short_index_acknowledgement_cannot_publish(self):
        from unittest.mock import Mock

        index = Mock()
        index.upsert.return_value = {'upserted_count': 0}
        job = self.upload().json()['job']
        with (
            patch('backend.features.documents.indexing.embed_texts', return_value=[[1.0, 0.0]]),
            patch('backend.models.vectors.ensure_index', return_value=index),
        ):
            self.assertTrue(self.run_processor())
        self.assertEqual(self.public(job)['error_code'], 'indexing_failed')
        self.assertEqual(self.public(job)['chunk_count'], 0)

    def test_synchronous_file_limit_allows_multipart_overhead(self):
        self.app.state.settings['BACKGROUND_INGESTION'] = False
        limit = self.app.state.settings['MAX_CONTENT_LENGTH_MB'] * 1024**2
        with (
            patch('backend.features.documents.service.split_text', return_value=['sample']),
            patch('backend.features.documents.service.embed_texts', return_value=[[1.0, 0.0]]),
            patch('backend.features.documents.service.upsert_vectors') as index,
        ):
            for size in [limit - 1, limit, limit + 1]:
                response = self.client.post(
                    '/upload', files={'document': ('edge.txt', b'a' * size, 'text/plain')}
                )
                self.assertEqual(response.status_code, 302)
            self.assertEqual(index.call_count, 2)
