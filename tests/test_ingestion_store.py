import concurrent.futures
import os
from pathlib import Path
import tempfile
import time
import unittest
from unittest.mock import patch
from uuid import uuid4

from pymongo import MongoClient

from config import Config
from runtime import operation_state
from database import ingestion_store as store
from database.db import MongoDatabase, database_scope, get_db, init_db


class StoreScenarios:
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.config = {k: getattr(Config, k) for k in dir(Config) if k.isupper()}
        self.config.update(TESTING=True, N8N_ENABLED=True, MONGODB_URI='',
                           DATABASE_PATH=Path(self.temp.name) / 'test.db')
        self.setup_backend()
        self.enterContext(database_scope(self.config))
        self.install_connection()
        init_db()
        db = get_db()
        db.execute('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)',
                   (2, 'second@example.test', '', 'user'))
        db.commit()

    def setup_backend(self):
        pass

    def install_connection(self):
        pass

    def new_job(self, body=b'hello', user_id=1):
        return store.create_job(user_id, 'example.txt', 'txt', 'text/plain', body, 'test-provider', 'test-model')

    def running(self):
        job, _ = self.new_job()
        self.assertIsNotNone(store.reserve_delivery(3, 15))
        self.assertIsNotNone(store.claim(job['job_id'], 'wf', 15, request_id=job['request_id']))
        self.assertTrue(store.request_processing(job['job_id'], 'wf'))
        self.assertTrue(store.request_processing(job['job_id'], 'wf'))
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
        self.assertEqual(sum(self.concurrently(add, (b'different1', b'different2', b'different3'))), 1)
        self.assertEqual(len(store.list_jobs(1)), 2)
        self.assertFalse(self.new_job(b'identical')[1])

    def test_one_claimant_and_one_worker(self):
        job, _ = self.new_job()
        winners = self.concurrently(lambda _: store.reserve_delivery(3, 15), range(8))
        self.assertEqual(sum(bool(row) for row in winners), 1)
        result = self.concurrently(lambda i: store.claim(job['job_id'], str(i), 15), range(8))
        winners = [row for row in result if row]
        self.assertEqual(len(winners), 1)
        winner = winners[0]
        self.assertEqual(store.claim(job['job_id'], winner['execution_id'], 15)['attempt_count'], 1)
        self.assertTrue(store.request_processing(job['job_id'], winner['execution_id']))
        workers = self.concurrently(lambda _: store.take_work(10), range(8))
        self.assertEqual(sum(bool(row) for row in workers), 1)

    def test_publication_and_callback_ordering(self):
        work = self.running()
        job_id, token = work['job_id'], work['worker_token']
        self.assertFalse(store.begin_delete(work['document_id'], 1))
        self.assertTrue(store.renew_work(job_id, token, 15))
        self.assertTrue(store.stage(job_id, token, 'INDEXING', 15))
        self.assertTrue(store.stage(job_id, token, 'EMBEDDING', 15))
        self.assertEqual(store.get_job(job_id)['status'], 'INDEXING')
        self.assertFalse(store.callback(job_id, 'wf', 'READY'))
        self.assertTrue(store.finish(job_id, token, 6))
        self.assertFalse(store.finish(job_id, token, 7))
        self.assertFalse(store.callback(job_id, 'wf', 'FAILED'))
        self.assertFalse(store.callback(job_id, 'other-execution', 'READY'))
        db = get_db()
        read_doc = lambda: db.execute('SELECT * FROM uploaded_documents WHERE id = ?', (work['document_id'],)).fetchone()
        self.assertEqual(read_doc()['chunk_count'], 0)
        self.assertTrue(store.callback(job_id, 'wf', 'READY'))
        self.assertTrue(store.callback(job_id, 'wf', 'READY'))
        self.assertFalse(store.callback(job_id, 'wf', 'FAILED'))
        self.assertEqual(read_doc()['chunk_count'], 6)
        self.assertNotIn('content', dict(read_doc()))
        self.assertTrue(store.begin_delete(work['document_id'], 1))
        self.assertTrue(store.begin_delete(work['document_id'], 1))
        self.assertEqual(read_doc()['chunk_count'], 0)
        db.execute('DELETE FROM uploaded_documents WHERE id = ?', (work['document_id'],))
        db.commit()
        self.assertIsNone(store.get_content(job_id))

    def test_recovery_after_unavailable_workflow_and_expired_worker(self):
        original, _ = self.new_job()
        job_id = original['job_id']
        delivery = store.reserve_delivery(2, 15)
        self.expire(delivery)
        self.assertEqual(store.recover(2), 1)
        self.assertIsNone(store.reserve_delivery(2, 10))  # exponential backoff
        self.expire(original)
        self.assertIsNotNone(store.reserve_delivery(2, 15))
        self.assertIsNotNone(store.claim(job_id, 'wf', 15))
        self.assertTrue(store.request_processing(job_id, 'wf'))
        work = store.take_work(15)
        self.expire(work)
        self.assertFalse(store.renew_work(job_id, work['worker_token'], 15))
        self.assertFalse(store.finish(job_id, work['worker_token'], 1))
        self.assertEqual(store.recover(2), 1)
        self.assertEqual(store.get_job(job_id)['status'], 'FAILED')
        retry = store.retry_job(job_id, 1)
        self.assertNotEqual(retry['request_id'], original['request_id'])
        self.assertEqual(retry['attempt_count'], 0)
        self.assertIsNotNone(store.reserve_delivery(2, 15))
        self.assertIsNone(store.claim(job_id, 'old', 15, request_id=original['request_id']))

    def test_transient_and_orphaned_result(self):
        work = self.running()
        job_id = work['job_id']
        self.assertTrue(store.finish(job_id, work['worker_token'], error_code='provider_error',
                                    error_message='Try again.', retryable=True, max_attempts=2))
        self.assertFalse(store.callback(job_id, 'wf', 'FAILED'))
        self.expire(work)
        self.assertIsNotNone(store.reserve_delivery(2, 15))
        self.assertIsNotNone(store.claim(job_id, 'wf2', 15))
        self.assertTrue(store.request_processing(job_id, 'wf2'))
        work = store.take_work(10)
        self.assertTrue(store.finish(job_id, work['worker_token'], error_code='provider_error',
                                    error_message='Try again.', retryable=True, max_attempts=2))
        self.expire(work)
        self.assertFalse(store.callback(job_id, 'wf2', 'FAILED'))
        self.assertEqual(store.recover(2), 1)
        self.assertEqual(store.get_job(job_id)['status'], 'FAILED')

    def test_legacy_document_counts_and_empty_source_not_leaked(self):
        db = get_db()
        db.execute('''INSERT INTO uploaded_documents (
            user_id, original_filename, stored_filename, file_type, pinecone_namespace, chunk_count
        ) VALUES (?, ?, ?, ?, ?, 0)''', (1, 'old.txt', 'opaque.txt', 'txt', 'user_1'))
        db.commit()
        self.new_job()
        with self.assertRaises(store.DocumentLimit):
            self.new_job(b'over limit')
        self.assertTrue(store.begin_delete(1, 1))

    def test_shared_rate_limit(self):
        with patch('database.ingestion_store.time.time', return_value=120):
            results = self.concurrently(lambda _: store.allow_mutation(1, 2), range(8))
        self.assertEqual(sum(results), 2)
        with patch('database.ingestion_store.time.time', return_value=180):
            self.assertTrue(store.allow_mutation(1, 2))


class TestSQLiteStore(StoreScenarios, unittest.TestCase):
    pass


@unittest.skipUnless(os.getenv('INGESTION_TEST_MONGO_URI'), 'Set INGESTION_TEST_MONGO_URI for Mongo integration')
class TestMongoStore(StoreScenarios, unittest.TestCase):
    def setup_backend(self):
        # Always generate a fresh database name independently of the URI.
        self.client = MongoClient(os.environ['INGESTION_TEST_MONGO_URI'], serverSelectionTimeoutMS=3000)
        self.name = 'test_rag_ingestion_' + uuid4().hex
        self.addCleanup(self.client.close)
        self.addCleanup(self.client.drop_database, self.name)

    def install_connection(self):
        operation_state()['db'] = MongoDatabase(self.client[self.name])
