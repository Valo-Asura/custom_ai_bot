import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import MagicMock, patch

from cryptography.fernet import Fernet
from fastapi.testclient import TestClient

from backend.application import create_app
from backend.config import Config, clean_api_key
from backend.database.connection import database_scope, init_db
from backend.models.providers import (
    get_provider_config,
    upsert_provider_config,
)
from backend.services.llm import (
    _extract_error_detail,
    _openai_compatible_chat,
    generate_response,
    test_chat_connection,
)


class TestGroqAndProviders(unittest.TestCase):
    def setUp(self):
        root = Path(self.enterContext(TemporaryDirectory()))

        class TestConfig(Config):
            TESTING = True
            PROVIDER_ENCRYPTION_KEY = Fernet.generate_key()
            SECRET_KEY = 'test-secret'
            GROQ_API_KEY = ''
            BACKGROUND_INGESTION = False
            VECTOR_BACKEND = 'pinecone'
            MONGODB_URI = ''
            DATABASE_PATH = root / 'test.db'
            UPLOAD_FOLDER = root / 'uploads'

        self.app = create_app(TestConfig)
        self.enterContext(database_scope(self.app.state.settings))
        init_db()

    def test_clean_api_key(self):
        self.assertEqual(clean_api_key(None), '')
        self.assertEqual(clean_api_key(''), '')
        self.assertEqual(clean_api_key('  gsk_12345  '), 'gsk_12345')
        self.assertEqual(clean_api_key('"gsk_12345"'), 'gsk_12345')
        self.assertEqual(clean_api_key("'gsk_12345'"), 'gsk_12345')
        self.assertEqual(clean_api_key('Bearer gsk_12345'), 'gsk_12345')
        self.assertEqual(clean_api_key('bearer "gsk_12345"'), 'gsk_12345')

    def test_extract_error_detail(self):
        mock_resp = MagicMock()
        mock_resp.json.return_value = {
            'error': {'message': 'Invalid API Key', 'code': 'invalid_api_key'}
        }
        self.assertEqual(_extract_error_detail(mock_resp), 'Invalid API Key')

    @patch('requests.post')
    def test_groq_401_error_handling(self, mock_post):
        mock_resp = MagicMock()
        mock_resp.ok = False
        mock_resp.status_code = 401
        mock_resp.json.return_value = {
            'error': {'message': 'Invalid API Key', 'code': 'invalid_api_key'}
        }
        mock_post.return_value = mock_resp

        with self.assertRaises(ValueError) as ctx:
            _openai_compatible_chat(
                base_url='https://api.groq.com/openai/v1',
                api_key='invalid_key',
                model='openai/gpt-oss-120b',
                system_prompt='sys',
                user_prompt='hi',
                provider_name='Groq',
            )

        self.assertIn('Groq API authentication failed (401 Unauthorized)', str(ctx.exception))
        self.assertIn('Invalid API Key', str(ctx.exception))
        # Must NOT mention .env
        self.assertNotIn('.env', str(ctx.exception))

    def test_missing_groq_api_key_message(self):
        with self.assertRaises(ValueError) as ctx:
            generate_response(
                provider='groq',
                model='openai/gpt-oss-120b',
                api_key='',
                system_prompt='sys',
                user_prompt='hi',
            )
        self.assertIn('API key is required for Groq', str(ctx.exception))
        # Must NOT mention .env
        self.assertNotIn('.env', str(ctx.exception))

    def test_groq_model_deprecation_auto_remap(self):
        with patch('backend.services.llm._openai_compatible_chat') as mock_chat:
            mock_chat.return_value = 'Mapped answer'
            generate_response(
                provider='groq',
                model='llama-3.3-70b-versatile',
                api_key='gsk_valid',
                system_prompt='sys',
                user_prompt='hi',
            )
            # Should have been remapped to openai/gpt-oss-120b
            self.assertEqual(mock_chat.call_args[0][2], 'openai/gpt-oss-120b')

    def test_no_env_key_on_production(self):
        # Set IS_VERCEL to True and a server-side GROQ_API_KEY
        self.app.state.settings['IS_VERCEL'] = True
        self.app.state.settings['GROQ_API_KEY'] = 'gsk_server_secret'

        # When user provides no api_key, it must NOT use GROQ_API_KEY on Vercel
        with self.assertRaises(ValueError) as ctx:
            generate_response(
                provider='groq',
                model='openai/gpt-oss-120b',
                api_key='',
                system_prompt='sys',
                user_prompt='hi',
            )
        self.assertIn('API key is required for Groq', str(ctx.exception))
        self.assertNotIn('gsk_server_secret', str(ctx.exception))
        self.assertNotIn('.env', str(ctx.exception))

        self.app.state.settings['IS_VERCEL'] = False

    @patch('requests.post')
    def test_groq_chat_success(self, mock_post):
        mock_resp = MagicMock()
        mock_resp.ok = True
        mock_resp.status_code = 200
        mock_resp.json.return_value = {'choices': [{'message': {'content': 'Hello there!'}}]}
        mock_post.return_value = mock_resp

        answer = generate_response(
            provider='groq',
            model='openai/gpt-oss-120b',
            api_key='gsk_valid_key',
            system_prompt='sys',
            user_prompt='hi',
        )
        self.assertEqual(answer, 'Hello there!')

    @patch('backend.services.llm.generate_response')
    def test_test_chat_connection(self, mock_gen):
        mock_gen.return_value = 'Connected successfully'
        ok, msg = test_chat_connection('groq', 'openai/gpt-oss-120b', 'gsk_test')
        self.assertTrue(ok)
        self.assertIn('Success! Groq answered', msg)

        mock_gen.side_effect = ValueError('Groq API authentication failed (401 Unauthorized)')
        ok, msg = test_chat_connection('groq', 'openai/gpt-oss-120b', 'gsk_bad')
        self.assertFalse(ok)
        self.assertIn('401 Unauthorized', msg)

    def test_provider_key_clearing(self):
        user_id = 1
        upsert_provider_config(
            user_id=user_id,
            chat_provider='groq',
            chat_model='llama-3.3-70b-versatile',
            chat_api_key='gsk_custom_key',
            embedding_provider='gemini',
            embedding_model='gemini-embedding-001',
            embedding_api_key='gem_custom_key',
        )

        cfg = get_provider_config(user_id)
        self.assertEqual(cfg['chat_api_key'], 'gsk_custom_key')

        # Now clear the custom chat key
        upsert_provider_config(
            user_id=user_id,
            chat_provider='groq',
            chat_model='llama-3.3-70b-versatile',
            chat_api_key='',
            embedding_provider='gemini',
            embedding_model='gemini-embedding-001',
            embedding_api_key='',
            clear_chat_key=True,
        )

        cfg_after = get_provider_config(user_id)
        self.assertEqual(cfg_after['chat_api_key'], '')

    def test_providers_test_route_unauthenticated(self):
        client = TestClient(self.app, follow_redirects=False)
        resp = client.post(
            '/providers/test',
            json={
                'chat_provider': 'groq',
                'chat_model': 'llama-3.3-70b-versatile',
                'chat_api_key': 'invalid_key',
            },
        )
        # Should redirect to login when unauthenticated
        self.assertEqual(resp.status_code, 302)

    @patch('backend.services.rag.generate_response')
    def test_chat_with_bot_failure_does_not_consume_message_quota(self, mock_gen):
        from backend.models.messages import list_chat_messages
        from backend.services.rag import chat_with_bot

        mock_gen.side_effect = ValueError(
            'Groq API authentication failed (401 Unauthorized): Invalid API Key.'
        )

        initial_messages = list_chat_messages(1)

        with self.assertRaises(ValueError):
            chat_with_bot(1, 'Hello bot!')

        after_messages = list_chat_messages(1)
        self.assertEqual(len(initial_messages), len(after_messages))


if __name__ == '__main__':
    unittest.main()
