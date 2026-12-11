from __future__ import annotations

import asyncio
import io
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase
from unittest.mock import patch

import httpx
from fastapi.testclient import TestClient

from app import create_app
from config import Config
from database import ingestion_store as store
from database.db import database_scope
from services.auth_service import register_user
from services.ingestion_worker import dispatch_once, process_once
from services.rag_service import list_chat_messages


BASE = '/api/internal/ingestion'


class IngestionAPITests(TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)

        class TestConfig(Config):
            TESTING = True
            DATABASE_PATH = root / 'app.db'
            UPLOAD_FOLDER = root / 'uploads'
            MONGODB_URI = ''
            VECTOR_BACKEND = 'pinecone'
            DEFAULT_EMBEDDING_PROVIDER = 'gemini'
            DEFAULT_EMBEDDING_MODEL = 'gemini-embedding-001'
            ADMIN_EMAIL = 'admin@example.test'
            ADMIN_PASSWORD = 'test-password'
            IS_VERCEL = False
            N8N_ENABLED = CHAT_STREAM_ENABLED = True
            N8N_TRANSPORT = 'callback'
            SECRET_KEY = 's' * 40
            N8N_WEBHOOK_URL = 'http://127.0.0.1:5678/webhook/rag-document-ingestion'
            N8N_WEBHOOK_SECRET = 'w' * 40
            N8N_INTERNAL_SECRET = 'i' * 40
            N8N_CALLBACK_SECRET = 'c' * 40

        self.app = create_app(TestConfig)
        self.client = self.enterContext(TestClient(self.app, follow_redirects=False))
        self.headers = {'X-Ingestion-Key': TestConfig.N8N_INTERNAL_SECRET}
        with database_scope(self.app.state.settings):
            self.second_user = register_user('second@example.test', 'local-testing')
        self.login(self.client, 1)

    def login(self, client, user_id):
        email = 'admin@example.test' if user_id == 1 else 'second@example.test'
        password = 'test-password' if user_id == 1 else 'local-testing'
        self.assertEqual(client.post('/login', data={'email': email, 'password': password}).status_code, 302)

    def upload(self, client=None, raw=b'Cobalt is the calibration lamp.', filename='calibration.txt'):
        return (client or self.client).post('/api/documents/upload', files={'document': (filename, io.BytesIO(raw))})

    def public(self, job):
        return self.client.get('/api/documents/jobs/' + job['job_id']).json()['job']

    def start(self, job, execution='first'):
        sent = []

        def webhook(request):
            self.assertEqual(request.headers['X-Ingestion-Webhook'], self.app.state.settings['N8N_WEBHOOK_SECRET'])
            sent.append(json.loads(request.content))
            return httpx.Response(202)

        async def dispatch():
            async with httpx.AsyncClient(transport=httpx.MockTransport(webhook)) as client:
                return await dispatch_once(self.app, client)
        self.assertTrue(asyncio.run(dispatch()))
        self.assertEqual(sent[0]['job_id'], job['job_id'])
        self.assertNotIn('content', sent[0])
        self.assertNotIn('sha256', sent[0])
        body = dict(sent[0], execution_id=execution)
        self.assertEqual(self.client.post(BASE + '/claim', json={**body, 'user_id': 900}, headers=self.headers).status_code, 404)
        claimed = self.client.post(BASE + '/claim', json=body, headers=self.headers).json()
        self.assertTrue(claimed['claimed'])
        self.assertFalse(self.client.post(BASE + '/claim', json={**body, 'execution_id': 'duplicate'}, headers=self.headers).json()['claimed'])
        params = {'job_id': job['job_id'], 'lease_token': claimed['lease_token']}
        self.assertEqual(self.client.post(BASE + '/process', json=params, headers=self.headers).status_code, 202)
        self.assertEqual(self.client.post(BASE + '/process', json=params, headers=self.headers).status_code, 202)
        return {**self.headers, 'X-Ingestion-Lease': claimed['lease_token']}

    def run_processor(self):
        return asyncio.run(process_once(self.app))

    def result(self, job, headers):
        return self.client.get(BASE + '/jobs/' + job['job_id'], headers=headers).json()['callback']

    def test_upload_validation_auth_and_deduplication(self):
        anonymous = self.enterContext(TestClient(self.app, follow_redirects=False))
        self.assertEqual(self.upload(anonymous).status_code, 401)
        self.assertEqual(self.upload(raw=b'bad pdf', filename='bad.pdf').status_code, 400)
        self.assertEqual(self.upload(raw=b'invalid\x00text').status_code, 400)
        self.assertEqual(self.upload(filename='../escape.txt').status_code, 400)
        self.assertEqual(self.client.post('/api/documents/upload', headers={'Origin': 'https://untrusted.test'}).status_code, 403)
        response = self.upload()
        self.assertEqual(response.status_code, 202)
        job = response.json()['job']
        self.assertEqual(job['status'], 'QUEUED')
        self.assertEqual(self.upload(filename='different.txt').json()['job']['job_id'], job['job_id'])
        self.login(anonymous, self.second_user)
        self.assertEqual(anonymous.get('/api/documents/jobs/' + job['job_id']).status_code, 404)
        self.assertEqual(anonymous.post('/api/documents/jobs/' + job['job_id'] + '/retry').status_code, 404)
        self.assertEqual(self.upload(anonymous).status_code, 202)

    def test_signed_terminal_state_and_existing_chat(self):
        job = self.upload().json()['job']
        headers = self.start(job)
        with patch('services.rag_service.generate_response', return_value='Before indexing.'):
            response = self.client.post('/chat/send', json={'message': 'What is the lamp?'})
        self.assertEqual(response.json()['context_count'], 0)
        with (patch('services.ingestion_processing.embed_texts', return_value=[[1.0, 2.0]]),
              patch('services.ingestion_processing.upsert_vectors')):
            self.assertTrue(self.run_processor())
        receipt = self.result(job, headers)
        self.assertEqual(self.public(job)['status'], 'INDEXING')
        self.assertEqual(self.client.post(BASE + '/callback', json=receipt).status_code, 401)
        wrong = {**receipt, 'outcome': 'FAILED'}
        self.assertEqual(self.client.post(BASE + '/callback', json=wrong, headers=headers).status_code, 403)
        self.assertEqual(self.client.post(BASE + '/callback', json={**receipt, 'timestamp': 1}, headers=headers).status_code, 403)
        for _ in range(2):
            self.assertEqual(self.client.post(BASE + '/callback', json=receipt, headers=headers).status_code, 200)
        self.assertEqual(self.public(job)['status'], 'READY')
        with patch('services.document_service.delete_document_vectors') as delete:
            response = self.client.post('/upload/documents/' + str(job['document_id']) + '/delete')
        self.assertEqual(response.status_code, 302)
        delete.assert_called_once()
        self.assertEqual(self.client.get('/api/documents/jobs/' + job['job_id']).status_code, 404)

    def test_provider_and_index_failure_retry_and_old_receipt(self):
        job = self.upload().json()['job']
        headers = self.start(job)
        with patch('services.ingestion_processing.embed_texts', side_effect=ValueError('secret should never be included')):
            self.assertTrue(self.run_processor())
        first_receipt = self.result(job, headers)
        self.assertEqual(self.client.post(BASE + '/callback', json=first_receipt, headers=headers).status_code, 200)
        failed = self.public(job)
        self.assertEqual(failed['error_code'], 'embedding_failed')
        self.assertNotIn('secret', failed['error_message'])
        response = self.client.post('/api/documents/jobs/' + job['job_id'] + '/retry')
        self.assertEqual(response.status_code, 202)
        self.assertNotEqual(response.json()['job']['request_id'], job['request_id'])
        self.assertEqual(self.client.post(BASE + '/callback', json=first_receipt, headers=headers).status_code, 403)
        second = self.start(response.json()['job'], 'second')
        with (patch('services.ingestion_processing.embed_texts', return_value=[[1.0, 2.0]]),
              patch('services.ingestion_processing.upsert_vectors', side_effect=ValueError('unsafe error'))):
            self.assertTrue(self.run_processor())
        self.assertEqual(self.client.post(BASE + '/callback', json=self.result(job, second), headers=second).status_code, 200)
        self.assertEqual(self.public(job)['error_code'], 'indexing_failed')

    def test_webhook_outage_leaves_durable_job(self):
        job = self.upload().json()['job']

        async def failed_delivery():
            def unavailable(request):
                raise httpx.ConnectError('offline', request=request)
            async with httpx.AsyncClient(transport=httpx.MockTransport(unavailable)) as client:
                return await dispatch_once(self.app, client)

        self.assertTrue(asyncio.run(failed_delivery()))
        with database_scope(self.app.state.settings):
            self.assertEqual(store.get_job(job['job_id'])['phase'], 'DISPATCHED')
            self.assertIsNotNone(store.get_content(job['job_id']))
        self.assertEqual(self.public(job)['status'], 'QUEUED')

    def test_streaming_and_incomplete_response(self):
        stream_headers = {'Accept': 'application/x-ndjson'}
        with patch('controllers.chat_controller.stream_response', return_value=iter([('co', {}), ('balt', {}), ('', {'completion_tokens': 2})])):
            response = self.client.post('/chat/send', json={'message': 'Which lamp?'}, headers=stream_headers)
            events = [json.loads(line) for line in response.content.splitlines()]
        self.assertEqual(events, [{'delta': 'co'}, {'delta': 'balt'}, {'done': True, 'context_count': 0}])

        def interrupted(**kwargs):
            yield 'partial', {}
            raise ValueError('interrupted')
        with patch('controllers.chat_controller.stream_response', side_effect=interrupted):
            response = self.client.post('/chat/send', json={'message': 'Which lamp?'}, headers=stream_headers)
            self.assertIn('error', json.loads(response.content.splitlines()[-1]))
        with database_scope(self.app.state.settings):
            self.assertEqual([m['content'] for m in list_chat_messages(1)], ['Which lamp?', 'cobalt'])

    def test_partial_index_resume_reuses_recorded_batch(self):
        self.app.state.settings.update(CHUNK_SIZE=12, CHUNK_OVERLAP=0, EMBEDDING_BATCH_SIZE=1, VECTOR_UPSERT_BATCH_SIZE=1)
        job = self.upload(raw=b'firstpart\n\nsecondpart').json()['job']
        self.start(job)
        indexed = {}
        embedded = []

        class Index:
            def upsert(self, vectors, namespace, **kwargs):
                for row in vectors:
                    if row['metadata']['chunk_index'] == 1 and not indexed.get('retrying'):
                        error = httpx.HTTPStatusError('upstream failure', request=httpx.Request('POST', 'https://example.test'),
                                                      response=httpx.Response(503))
                        raise error
                    indexed[row['id']] = row

            def fetch(self, ids, namespace, **kwargs):
                return {'vectors': {key: indexed[key] for key in ids if key in indexed}}

        def embed(**kwargs):
            embedded.extend(kwargs['texts'])
            return [[1.0, 2.0] for _ in kwargs['texts']]

        index = Index()
        with (patch('services.ingestion_processing.embed_texts', side_effect=embed),
              patch('services.pinecone_service._index', return_value=index),
              patch('services.pinecone_service.ensure_index', return_value=index),
              patch('database.ingestion_store._delay', return_value=0)):
            self.assertTrue(self.run_processor())
            self.assertEqual(self.public(job)['status'], 'QUEUED')
            self.assertEqual(self.public(job)['chunk_count'], 0)
            indexed['retrying'] = True
            headers = self.start(job, 'recovery')
            self.assertTrue(self.run_processor())
            self.assertEqual(self.client.post(BASE + '/callback', json=self.result(job, headers), headers=headers).status_code, 200)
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
        font = DictionaryObject({name('/Type'): name('/Font'), name('/Subtype'): name('/Type1'),
                                 name('/BaseFont'): name('/Helvetica')})
        page[name('/Resources')] = DictionaryObject({name('/Font'): DictionaryObject({name('/F1'): font})})
        contents = DecodedStreamObject()
        contents.set_data(b'BT /F1 12 Tf 20 250 Td (Cobalt calibration lamp) Tj ET')
        page.replace_contents(contents)
        pdf_bytes = io.BytesIO()
        pdf.write(pdf_bytes)

        for mime, filename, data in [
            ('application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'notes.docx', docx_bytes),
            ('application/pdf', 'notes.pdf', pdf_bytes),
        ]:
            with self.subTest(filename=filename):
                response = self.client.post('/api/documents/upload', files={'document': (filename, io.BytesIO(data.getvalue()), mime)})
                self.assertEqual(response.status_code, 202)
                job = response.json()['job']
                headers = self.start(job, filename.replace('.', '-'))
                with (patch('services.ingestion_processing.embed_texts', return_value=[[1.0, 2.0]]) as embed,
                      patch('services.ingestion_processing.upsert_vectors')):
                    self.assertTrue(self.run_processor())
                self.assertEqual(embed.call_args.kwargs['texts'], ['Cobalt calibration lamp'])
                self.assertEqual(self.client.post(BASE + '/callback', json=self.result(job, headers), headers=headers).status_code, 200)
                self.assertEqual(self.public(job)['status'], 'READY')

    def test_retrieval_filters_partial_and_different_model_documents(self):
        ready = self.upload().json()['job']
        headers = self.start(ready)
        with (patch('services.ingestion_processing.embed_texts', return_value=[[1.0, 2.0]]),
              patch('services.ingestion_processing.upsert_vectors')):
            self.assertTrue(self.run_processor())
        self.assertEqual(self.client.post(BASE + '/callback', json=self.result(ready, headers), headers=headers).status_code, 200)
        pending = self.upload(raw=b'A pending document.').json()['job']
        matches = [
            {'score': 1, 'metadata': {'document_id': pending['document_id'], 'chunk_index': 0, 'text': 'Hidden'}},
            {'score': .9, 'metadata': {'document_id': ready['document_id'], 'chunk_index': 0, 'text': 'Cobalt'}},
            {'score': .8, 'metadata': {'document_id': ready['document_id'], 'chunk_index': 0, 'text': 'Cobalt'}},
        ]
        with (patch('services.rag_service.embed_texts', return_value=[[1.0, 2.0]]),
              patch('services.rag_service.query_vectors', return_value=matches) as query,
              patch('services.rag_service.generate_response', return_value='Cobalt') as generate):
            result = self.client.post('/chat/send', json={'message': 'Which lamp?'})
            self.assertEqual(result.json()['context_count'], 1)
            self.assertEqual(query.call_args.kwargs['document_ids'], [ready['document_id']])
            self.assertEqual(json.loads(generate.call_args.kwargs['user_prompt'])['document_excerpts'], ['Cobalt'])
            self.app.state.settings['DEFAULT_EMBEDDING_MODEL'] = 'different-model'
            result = self.client.post('/chat/send', json={'message': 'What about another model?'})
            self.assertEqual(result.json()['context_count'], 0)
            self.assertEqual(query.call_count, 1)

    def test_feature_disabled_keeps_legacy_upload(self):
        self.app.state.settings['N8N_ENABLED'] = False
        self.assertEqual(self.upload().status_code, 404)
        with (patch('services.document_service.embed_texts', return_value=[[1.0, 2.0]]),
              patch('services.document_service.upsert_vectors') as upsert):
            response = self.client.post('/upload', files={'document': ('legacy.txt', io.BytesIO(b'Legacy fixture'))})
        self.assertEqual(response.status_code, 302)
        upsert.assert_called_once()
        with database_scope(self.app.state.settings):
            self.assertEqual(store.list_jobs(1), [])

    def test_sqlite_index_publishes_and_retrieves_only_ready_vectors(self):
        self.app.state.settings['VECTOR_BACKEND'] = 'sqlite'
        job = self.upload().json()['job']
        headers = self.start(job)
        with patch('services.ingestion_processing.embed_texts', return_value=[[1.0, 2.0]]):
            self.assertTrue(self.run_processor())
        from services.rag_service import prepare_chat
        with patch('services.rag_service.embed_texts', return_value=[[1.0, 2.0]]):
            with database_scope(self.app.state.settings):
                self.assertEqual(prepare_chat(1, 'Which lamp?')[1], [])
            self.assertEqual(
                self.client.post(BASE + '/callback', json=self.result(job, headers), headers=headers).status_code,
                200,
            )
            with database_scope(self.app.state.settings):
                self.assertEqual(prepare_chat(1, 'Which lamp?')[1], ['Cobalt is the calibration lamp.'])
        response = self.client.post('/upload/documents/' + str(job['document_id']) + '/delete')
        self.assertEqual(response.status_code, 302)
        with database_scope(self.app.state.settings):
            from database.db import get_db
            self.assertEqual(get_db().execute('SELECT COUNT(*) FROM local_vectors').fetchone()[0], 0)

    def test_outbound_cloud_claim_and_signed_result(self):
        self.app.state.settings['N8N_TRANSPORT'] = 'outbound'
        job = self.upload().json()['job']
        self.assertEqual(self.client.post(BASE + '/claim', json={}, headers=self.headers).status_code, 404)
        events = []

        def cloud(request):
            self.assertEqual(request.headers['X-Ingestion-Webhook'], self.app.state.settings['N8N_WEBHOOK_SECRET'])
            payload = json.loads(request.content)
            events.append(payload)
            self.assertEqual(set(payload), {'event', 'job_id', 'request_id', 'schema_version'} |
                             ({'receipt'} if payload['event'] == 'result' else set()))
            reply = {**payload, 'execution_id': f'cloud-{len(events)}'}
            return httpx.Response(202 if payload['event'] == 'dispatch' else 200, json=reply)

        async def dispatch():
            async with httpx.AsyncClient(transport=httpx.MockTransport(cloud)) as client:
                return await dispatch_once(self.app, client)

        self.assertTrue(asyncio.run(dispatch()))
        with (patch('services.ingestion_processing.embed_texts', return_value=[[1.0, 2.0]]),
              patch('services.ingestion_processing.upsert_vectors')):
            self.assertTrue(self.run_processor())
        self.assertNotEqual(self.public(job)['status'], 'READY')
        with database_scope(self.app.state.settings):
            recorded = store.get_job(job['job_id'])
            self.assertEqual(recorded['phase'], 'RESULT')
            self.assertEqual(recorded['execution_id'], 'cloud-1')
            # Advance only the report throttle without expiring the processing result.
            from database.db import get_db
            get_db().execute('UPDATE ingestion_jobs SET updated_at=0 WHERE job_id=?', (job['job_id'],))
            get_db().commit()
        self.assertTrue(asyncio.run(dispatch()))
        self.assertEqual([event['event'] for event in events], ['dispatch', 'result'])
        self.assertEqual(self.public(job)['status'], 'READY')
