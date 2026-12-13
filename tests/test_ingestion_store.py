import concurrent.futures
import os
import tempfile
import time
import unittest
from pathlib import Path
from unittest.mock import patch
from uuid import uuid4

from pymongo import MongoClient

from backend.config import Config
from backend.database.connection import database_scope, get_db, init_db
from backend.database.mongo_adapter import MongoDatabase
from backend.features.documents import jobs as store
from backend.runtime import operation_state


class StoreScenarios:
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.config = {k: getattr(Config, k) for k in dir(Config) if k.isupper()}
        self.config.update(
            TESTING=True,
            BACKGROUND_INGESTION=True,
            MONGODB_URI='',
            DATABASE_PATH=Path(self.temp.name) / 'test.db',
        )
        self.setup_backend()
        self.enterContext(database_scope(self.config))
        self.install_connection()
        init_db()
        db = get_db()
        db.execute(
            'INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)',
            (2, 'second@example.test', '', 'user'),
        )
        db.commit()

    def setup_backend(self):
        pass

    def install_connection(self):
        pass

    def new_job(self, body=b'hello', user_id=1):
        return store.create_job(
            user_id, 'example.txt', 'txt', 'text/plain', body, 'test-provider', 'test-model'
        )

    def running(self):
        job, _ = self.new_job()
        work = store.take_work(20)
        self.assertIsNone(store.take_work(20))
        return work

    def expire(self, job):
        # Simulate a completed lease without wall-clock sleeps.
        job = store.get_job(job['job_id'])
        self.assertIsNotNone(store._change(job, lease_until=time.time() - 1))

    def concurrently(self, function, values):
        def isolated_context(value):
            with database_scope(self.config):
                self.install_connection()
                return function(value)

        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as workers:
            return list(workers.map(isolated_context, values))

    def test_duplicate_upload_concurrency_scope_and_limit(self):
        results = self.concurrently(self.new_job, [b'identical'] * 8)
        self.assertEqual(sum(created for _, created in results), 1)
        self.assertEqual(len({job['document_id'] for job, _ in results}), 1)
        job = results[0][0]
        self.assertEqual(store.get_content(job['job_id']), b'identical')
        self.assertNotIn('content', store.get_job(job['job_id']))
        self.assertIsNone(store.get_job(job['job_id'], 2))
        self.assertIsNone(store.retry_job(job['job_id'], 2))
        self.assertTrue(self.new_job(b'identical', user_id=2)[1])

        def add(content):
            try:
                return self.new_job(content)[1]
            except store.DocumentLimit:
                return False

        self.assertEqual(
            sum(self.concurrently(add, (b'different1', b'different2', b'different3'))), 1
        )
        self.assertEqual(len(store.list_jobs(1)), 2)
        self.assertFalse(self.new_job(b'identical')[1])

    def test_one_worker(self):
        self.new_job()
        workers = self.concurrently(lambda _: store.take_work(10), range(8))
        self.assertEqual(sum(bool(row) for row in workers), 1)

    def test_atomic_publication(self):
        work = self.running()
        job_id, token = work['job_id'], work['worker_token']
        self.assertFalse(store.begin_delete(work['document_id'], 1))
        self.assertTrue(store.renew_work(job_id, token, 15))
        self.assertTrue(store.stage(job_id, token, 'INDEXING', 15))
        self.assertTrue(store.stage(job_id, token, 'EMBEDDING', 15))
        self.assertEqual(store.get_job(job_id)['status'], 'INDEXING')
        self.assertTrue(store.finish(job_id, token, 6))
        self.assertFalse(store.finish(job_id, token, 7))
        db = get_db()

        def read_doc():
            return db.execute(
                'SELECT * FROM uploaded_documents WHERE id = ?', (work['document_id'],)
            ).fetchone()

        self.assertEqual(read_doc()['chunk_count'], 6)
        self.assertNotIn('content', dict(read_doc()))
        self.assertTrue(store.begin_delete(work['document_id'], 1))
        self.assertTrue(store.begin_delete(work['document_id'], 1))
        self.assertEqual(read_doc()['chunk_count'], 0)
        db.execute('DELETE FROM uploaded_documents WHERE id = ?', (work['document_id'],))
        db.commit()
        self.assertIsNone(store.get_content(job_id))

    def test_recovery_after_expired_worker(self):
        original, _ = self.new_job()
        job_id = original['job_id']
        work = store.take_work(15)
        self.expire(work)
        self.assertEqual(store.recover(2), 1)
        self.assertIsNone(store.take_work(10))  # exponential backoff
        self.expire(original)
        work = store.take_work(15)
        self.expire(work)
        self.assertFalse(store.renew_work(job_id, work['worker_token'], 15))
        self.assertFalse(store.finish(job_id, work['worker_token'], 1))
        self.assertEqual(store.recover(2), 1)
        self.assertEqual(store.get_job(job_id)['status'], 'FAILED')
        retry = store.retry_job(job_id, 1)
        self.assertNotEqual(retry['request_id'], original['request_id'])
        self.assertEqual(retry['attempt_count'], 0)

    def test_transient_error_retry_limit(self):
        work = self.running()
        job_id = work['job_id']
        self.assertTrue(
            store.finish(
                job_id,
                work['worker_token'],
                error_code='provider_error',
                error_message='Try again.',
                retryable=True,
                max_attempts=2,
            )
        )
        self.expire(work)
        work = store.take_work(10)
        self.assertTrue(
            store.finish(
                job_id,
                work['worker_token'],
                error_code='provider_error',
                error_message='Try again.',
                retryable=True,
                max_attempts=2,
            )
        )
        self.assertEqual(store.get_job(job_id)['status'], 'FAILED')

    def test_legacy_document_counts_and_empty_source_not_leaked(self):
        db = get_db()
        db.execute(
            """INSERT INTO uploaded_documents (
            user_id, original_filename, stored_filename, file_type, pinecone_namespace, chunk_count
        ) VALUES (?, ?, ?, ?, ?, 0)""",
            (1, 'old.txt', 'opaque.txt', 'txt', 'user_1'),
        )
        db.commit()
        self.new_job()
        with self.assertRaises(store.DocumentLimit):
            self.new_job(b'over limit')
        self.assertTrue(store.begin_delete(1, 1))

    def test_shared_rate_limit(self):
        with patch('backend.features.documents.jobs.time.time', return_value=120):
            results = self.concurrently(lambda _: store.allow_mutation(1, 2), range(8))
        self.assertEqual(sum(results), 2)
        with patch('backend.features.documents.jobs.time.time', return_value=180):
            self.assertTrue(store.allow_mutation(1, 2))

    def test_encrypted_settings_and_migration(self):
        from cryptography.fernet import Fernet

        from backend.credentials import CredentialError, migrate_credentials
        from backend.models.providers import (
            get_provider_config,
            list_provider_overview,
            upsert_provider_config,
        )

        self.config['PROVIDER_ENCRYPTION_KEY'] = Fernet.generate_key()
        db = get_db()
        upsert_provider_config(1, 'groq', 'g', 'one-key', 'gemini', 'e', 'second-key')

        def raw():
            return dict(
                db.execute('SELECT * FROM provider_configs WHERE user_id = ?', (1,)).fetchone()
            )

        self.assertTrue(raw()['chat_api_key'].startswith('fernet:v1:'))
        self.assertNotIn('one-key', str(raw()))
        self.assertNotIn('second-key', str(list_provider_overview()))
        self.assertEqual(get_provider_config(1)['embedding_api_key'], 'second-key')
        upsert_provider_config(1, 'gemini', 'new', '', 'gemini', 'e', '')
        self.assertEqual(get_provider_config(1)['chat_api_key'], '')
        self.assertEqual(get_provider_config(1)['embedding_api_key'], 'second-key')
        if isinstance(db, MongoDatabase):
            db._collection('provider_configs').update_one(
                {'user_id': 1}, {'$set': {'chat_api_key': 'legacy'}}
            )
        else:
            db.execute("UPDATE provider_configs SET chat_api_key='legacy' WHERE user_id=1")
        self.assertEqual(migrate_credentials(db), 1)
        self.assertEqual(migrate_credentials(db), 0)
        self.assertEqual(get_provider_config(1)['chat_api_key'], 'legacy')
        self.assertNotIn('legacy', str(raw()))
        self.config['PROVIDER_ENCRYPTION_KEY'] = Fernet.generate_key()
        with self.assertRaises(CredentialError):
            get_provider_config(1)
        self.config['PROVIDER_ENCRYPTION_KEY'] = ''
        with self.assertRaises(CredentialError):
            upsert_provider_config(1, 'gemini', 'new', 'replacement', 'gemini', 'e', '')

    def test_model_replacement_and_cleanup_recovery(self):
        from unittest.mock import Mock

        from backend.features.documents.repository import get_document_by_id

        first = self.running()
        self.assertTrue(store.finish(first['job_id'], first['worker_token'], 3))
        self.new_job(b'second')

        def upload():
            return store.create_job(
                1, 'new.txt', 'txt', 'text/plain', b'hello', 'test-provider', 'new-model'
            )

        replacement, created = upload()
        self.assertTrue(created)
        self.assertEqual(first['document_id'], replacement['document_id'])
        self.assertFalse(upload()[1])
        self.assertEqual(len(store.list_jobs(1)), 2)

        def published():
            doc = get_document_by_id(first['document_id'])
            return doc['pinecone_namespace'], doc['chunk_count']

        self.assertEqual(published(), (first['pinecone_namespace'], 3))
        pending = store.take_work(20)
        if pending['job_id'] != replacement['job_id']:
            pending = store.take_work(20)
        self.assertTrue(
            store.finish(pending['job_id'], pending['worker_token'], error_code='indexing_failed')
        )
        self.assertEqual(published(), (first['pinecone_namespace'], 3))
        job = store.get_job(first['job_id'])
        self.assertTrue(store.clean_index(job, Mock()))
        self.assertTrue(store.retry_job(first['job_id'], 1))
        retry = store.take_work(20)
        self.assertTrue(store.finish(retry['job_id'], retry['worker_token'], 5))
        self.assertEqual(published(), (store.target_namespace(retry), 5))
        [obsolete] = store.pending_cleanup(time.time())
        self.assertFalse(store.clean_index(obsolete, Mock(side_effect=ValueError())))
        self.assertEqual(store.pending_cleanup(time.time()), [])
        self.expire(obsolete)
        [cleanup] = store.pending_cleanup(time.time())
        delete = Mock()
        self.assertTrue(store.clean_index(cleanup, delete))
        delete.assert_called_once_with(
            1, first['document_id'], namespace=first['pinecone_namespace']
        )
        self.assertEqual(store.pending_cleanup(time.time()), [])

    def test_heartbeat_lag_and_expired_lease_recovery(self):
        from backend.features.documents.monitoring import delayed, heartbeat, worker_health
        from backend.workers.ingestion import recover_queue

        self.assertEqual(worker_health()['status'], 'degraded')
        heartbeat()
        self.assertEqual(worker_health()['status'], 'ok')
        job, _ = self.new_job()
        with patch('backend.features.documents.monitoring.time', return_value=time.time() + 100):
            heartbeat()
            self.assertTrue(delayed(job))
            self.assertEqual(worker_health()['status'], 'degraded')
        self.expire(store.take_work(10))
        self.assertEqual(worker_health()['expired_leases'], 1)
        recover_queue(2)
        self.assertEqual(worker_health()['recovered'], 1)
        self.assertEqual(worker_health()['expired_leases'], 0)
        self.config['BACKGROUND_INGESTION'] = False
        self.assertEqual(worker_health()['status'], 'disabled')


class TestSQLiteStore(StoreScenarios, unittest.TestCase):
    pass


@unittest.skipUnless(
    os.getenv('INGESTION_TEST_MONGO_URI'), 'Set INGESTION_TEST_MONGO_URI for Mongo integration'
)
class TestMongoStore(StoreScenarios, unittest.TestCase):
    def setup_backend(self):
        # Always generate a fresh database name independently of the URI.
        self.client = MongoClient(
            os.environ['INGESTION_TEST_MONGO_URI'], serverSelectionTimeoutMS=3000
        )
        self.name = 'test_rag_ingestion_' + uuid4().hex
        self.addCleanup(self.client.close)
        self.addCleanup(self.client.drop_database, self.name)

    def install_connection(self):
        operation_state()['db'] = MongoDatabase(self.client[self.name])
