"""End-to-end checks use disposable storage and stub only external model calls."""

import asyncio
import os
import secrets
import socket
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest import TestCase, skipUnless
from unittest.mock import patch

import uvicorn
from cryptography.fernet import Fernet

from backend.application import create_app
from backend.config import Config
from backend.workers.ingestion import process_once


@skipUnless(os.getenv('RUN_BROWSER_TESTS') == '1', 'Enable browser checks with RUN_BROWSER_TESTS=1')
class BrowserTests(TestCase):
    def test_upload_navigation_reindex_and_chat(self):
        from playwright.sync_api import sync_playwright

        root = Path(self.enterContext(TemporaryDirectory()))

        class Local(Config):
            TESTING = True
            ADMIN_EMAIL = 'browser@example.test'
            ADMIN_PASSWORD = secrets.token_urlsafe(24)
            SECRET_KEY = secrets.token_urlsafe(32)
            PROVIDER_ENCRYPTION_KEY = Fernet.generate_key()
            IS_VERCEL = SESSION_COOKIE_SECURE = CHAT_STREAM_ENABLED = False
            MONGODB_URI = ''
            DATABASE_URL = ''
            DATABASE_PATH = root / 'test.db'
            UPLOAD_FOLDER = root / 'uploads'
            BACKGROUND_INGESTION = True
            VECTOR_BACKEND = 'sqlite'
            DEFAULT_CHAT_PROVIDER = 'groq'
            DEFAULT_CHAT_MODEL = 'openai/gpt-oss-120b'
            DEFAULT_EMBEDDING_PROVIDER = 'ollama'
            DEFAULT_EMBEDDING_MODEL = 'nomic-embed-text'

        app = create_app(Local)
        worker = self.enterContext(ThreadPoolExecutor(max_workers=1))
        sock = self.enterContext(socket.socket())
        sock.bind(('127.0.0.1', 0))
        url = f'http://127.0.0.1:{sock.getsockname()[1]}'
        server = uvicorn.Server(uvicorn.Config(app, log_level='error'))
        thread = threading.Thread(target=server.run, kwargs={'sockets': [sock]}, daemon=True)
        thread.start()
        self.addCleanup(thread.join, 5)
        self.addCleanup(setattr, server, 'should_exit', True)
        for _ in range(100):
            if server.started:
                break
            time.sleep(0.1)
        self.assertTrue(server.started)
        for module in ['backend.features.documents.indexing', 'backend.services.rag']:
            self.enterContext(patch(module + '.embed_texts', return_value=[[1.0, 0.0]]))
        chat = self.enterContext(
            patch('backend.services.rag.generate_response', return_value='Cobalt')
        )
        pw = self.enterContext(sync_playwright())
        browser = pw.chromium.launch(executable_path=os.getenv('TEST_CHROME_PATH'))
        self.addCleanup(browser.close)
        page = browser.new_page()
        page.set_default_timeout(9000)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route(
            '**/*',
            lambda route: (
                route.continue_() if route.request.url.startswith(url + '/') else route.abort()
            ),
        )
        page.goto(url + '/login')
        page.fill('[name=email]', Local.ADMIN_EMAIL)
        page.fill('[name=password]', Local.ADMIN_PASSWORD)
        colors = page.locator('button').first.evaluate(
            '(el)=>[getComputedStyle(el).color,getComputedStyle(el).backgroundColor]'
        )
        self.assertEqual(colors, ['rgb(255, 255, 255)', 'rgb(112, 68, 222)'])
        page.click('button')
        page.wait_for_url('**/dashboard')

        def navigate(path):
            page.click(f'nav a[href="/{path}"]')
            page.wait_for_url('**/' + path)
            page.locator('main h1').first.wait_for()

        def check_width(width):
            self.assertLessEqual(
                page.evaluate('document.documentElement.scrollWidth'), width, page.url
            )

        for width in [1366, 390, 320]:
            page.set_viewport_size({'width': width, 'height': 840})
            for path in ['dashboard', 'providers', 'personality', 'admin', 'chat', 'upload']:
                navigate(path)
                check_width(width)

        page.set_input_files(
            'input[type=file]',
            {
                'name': 'example' * 12 + '.txt',
                'mimeType': 'text/plain',
                'buffer': b'The lamp uses cobalt.',
            },
        )
        with page.expect_response('**/api/documents/upload') as response:
            page.get_by_role('button', name='Upload and Index').click()
        self.assertEqual(response.value.status, 202)
        self.assertTrue(
            worker.submit(asyncio.run, process_once(app.state.settings)).result(timeout=20)
        )
        page.get_by_text('Ready', exact=True).first.wait_for()
        check_width(320)
        navigate('providers')
        page.select_option('#embedding_model', 'all-minilm')
        page.get_by_role('button', name='Save Provider Settings').click()
        page.get_by_text('Settings saved.', exact=False).first.wait_for()
        navigate('upload')
        with page.expect_response('**/reindex') as response:
            page.get_by_role('button', name='Re-index').click()
        self.assertEqual(response.value.status, 202)
        self.assertTrue(
            worker.submit(asyncio.run, process_once(app.state.settings)).result(timeout=20)
        )
        page.get_by_text('Ready', exact=True).first.wait_for()
        navigate('admin')
        check_width(320)
        page.once('dialog', lambda dialog: dialog.dismiss())
        page.get_by_role('button', name='Delete document').click()
        navigate('chat')
        page.fill('#chat-input', 'Which material?')
        page.click('#chat-form button')
        page.get_by_text('Cobalt', exact=True).first.wait_for()
        self.assertIn('The lamp uses cobalt.', chat.call_args.kwargs['user_prompt'])
        self.assertEqual(errors, [])
