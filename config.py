import os
import tempfile
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / '.env')


def _resolve_runtime_path(configured_path: str, *, for_uploads: bool = False) -> Path:
    candidate = Path(configured_path)
    if not candidate.is_absolute():
        candidate = (BASE_DIR / candidate).resolve()

    # Vercel serverless functions cannot rely on persistent writes inside the project directory.
    if os.getenv('VERCEL') and not os.getenv('DATABASE_URL'):
        runtime_root = Path(tempfile.gettempdir()) / 'personal-ai-bot-builder'
        runtime_root.mkdir(parents=True, exist_ok=True)
        suffix = 'uploads' if for_uploads else 'app.db'
        return runtime_root / suffix

    return candidate


def _env_flag(name: str, default: bool = False) -> bool:
    value = os.getenv(name)
    if value is None:
        return default
    return value.strip().lower() in {'1', 'true', 'yes', 'on'}


def _clean_secret(value: str | None) -> str:
    if not value:
        return ''
    cleaned = value.strip().strip("'\"`")
    if cleaned.lower().startswith('bearer '):
        cleaned = cleaned[7:].strip().strip("'\"`")
    return cleaned


class Config:
    IS_VERCEL = bool(os.getenv('VERCEL'))
    SESSION_COOKIE_SAMESITE = 'Lax'
    SESSION_COOKIE_SECURE = IS_VERCEL
    SECRET_KEY = os.getenv('APP_SECRET_KEY') or os.getenv('FLASK_SECRET_KEY', 'dev-secret-key-change-me')
    ADMIN_EMAIL = os.getenv('ADMIN_EMAIL', 'admin@example.com')
    ADMIN_PASSWORD = os.getenv('ADMIN_PASSWORD', 'admin123')

    MONGODB_URI = os.getenv('MONGODB_URI', '').strip()
    MONGODB_DB_NAME = os.getenv('MONGODB_DB_NAME', 'personal-ai-bot-builder').strip() or 'personal-ai-bot-builder'
    DATABASE_URL = os.getenv('DATABASE_URL', '').strip() or None
    DATABASE_PATH = _resolve_runtime_path(os.getenv('DATABASE_PATH', 'database/app.db'))
    UPLOAD_FOLDER = _resolve_runtime_path(os.getenv('UPLOAD_FOLDER', 'uploads'), for_uploads=True)
    MAX_CONTENT_LENGTH_MB = int(os.getenv('MAX_CONTENT_LENGTH_MB', '5'))
    MAX_CONTENT_LENGTH = MAX_CONTENT_LENGTH_MB * 1024 * 1024
    HTTP_CONNECT_TIMEOUT_SECONDS = float(os.getenv('HTTP_CONNECT_TIMEOUT_SECONDS', '3'))
    HTTP_READ_TIMEOUT_SECONDS = float(os.getenv('HTTP_READ_TIMEOUT_SECONDS', '8'))
    LOCAL_HTTP_READ_TIMEOUT_SECONDS = float(os.getenv('LOCAL_HTTP_READ_TIMEOUT_SECONDS', '4'))
    CHAT_STREAM_ENABLED = _env_flag('CHAT_STREAM_ENABLED')
    CHAT_MAX_TOKENS = int(os.getenv('CHAT_MAX_TOKENS', '450'))
    MONGO_SERVER_SELECTION_TIMEOUT_MS = int(os.getenv('MONGO_SERVER_SELECTION_TIMEOUT_MS', '2500'))
    MONGO_CONNECT_TIMEOUT_MS = int(os.getenv('MONGO_CONNECT_TIMEOUT_MS', '2500'))
    MONGO_SOCKET_TIMEOUT_MS = int(os.getenv('MONGO_SOCKET_TIMEOUT_MS', '6000'))
    MONGO_AUTO_CREATE_INDEXES = _env_flag('MONGO_AUTO_CREATE_INDEXES', default=not IS_VERCEL)

    VECTOR_BACKEND = os.getenv('VECTOR_BACKEND', 'pinecone')
    FASTEMBED_CACHE_DIR = os.getenv('FASTEMBED_CACHE_DIR', str(Path.home() / '.cache' / 'custom-ai-bot' / 'fastembed'))
    PINECONE_API_KEY = _clean_secret(os.getenv('PINECONE_API_KEY'))
    PINECONE_INDEX_NAME = os.getenv('PINECONE_INDEX_NAME', 'personal-ai-bot').strip()
    PINECONE_CLOUD = os.getenv('PINECONE_CLOUD', 'aws').strip()
    PINECONE_REGION = os.getenv('PINECONE_REGION', 'us-east-1').strip()

    GROQ_API_KEY = _clean_secret(os.getenv('GROQ_API_KEY'))
    OPENROUTER_API_KEY = _clean_secret(os.getenv('OPENROUTER_API_KEY'))
    GEMINI_API_KEY = _clean_secret(os.getenv('GEMINI_API_KEY') or os.getenv('GOOGLE_API_KEY'))
    HUGGINGFACE_API_KEY = _clean_secret(os.getenv('HUGGINGFACE_API_KEY'))
    OLLAMA_BASE_URL = os.getenv('OLLAMA_BASE_URL', 'http://localhost:11434').rstrip('/')

    DEFAULT_CHAT_PROVIDER = os.getenv('DEFAULT_CHAT_PROVIDER', 'groq')
    DEFAULT_CHAT_MODEL = os.getenv('DEFAULT_CHAT_MODEL', 'openai/gpt-oss-120b')
    DEFAULT_EMBEDDING_PROVIDER = os.getenv('DEFAULT_EMBEDDING_PROVIDER', 'gemini')
    DEFAULT_EMBEDDING_MODEL = os.getenv('DEFAULT_EMBEDDING_MODEL', 'gemini-embedding-001')

    CHUNK_SIZE = int(os.getenv('CHUNK_SIZE', '1000'))
    CHUNK_OVERLAP = int(os.getenv('CHUNK_OVERLAP', '150'))

    ALLOWED_EXTENSIONS = {'pdf', 'txt', 'docx'}
    CHAT_PROVIDERS = ['groq', 'openrouter', 'gemini', 'huggingface', 'ollama']
    EMBEDDING_PROVIDERS = ['gemini', 'huggingface', 'ollama', 'pinecone', 'sentence-transformers', 'fastembed']

    N8N_ENABLED = _env_flag('N8N_ENABLED')
    N8N_TRANSPORT = os.getenv('N8N_TRANSPORT', 'callback').strip().lower()
    N8N_WEBHOOK_URL = os.getenv('N8N_WEBHOOK_URL', '').strip()
    N8N_WEBHOOK_SECRET = os.getenv('N8N_WEBHOOK_SECRET', '')
    N8N_INTERNAL_SECRET = os.getenv('N8N_INTERNAL_SECRET', '')
    N8N_CALLBACK_SECRET = os.getenv('N8N_CALLBACK_SECRET', '')
    N8N_REQUEST_TIMEOUT = float(os.getenv('N8N_REQUEST_TIMEOUT', '8'))
    INGESTION_MAX_CONCURRENCY = int(os.getenv('INGESTION_MAX_CONCURRENCY', '2'))
    INGESTION_MAX_RETRIES = int(os.getenv('INGESTION_MAX_RETRIES', '3'))
    INGESTION_POLL_INTERVAL = float(os.getenv('INGESTION_POLL_INTERVAL', '2'))
    INGESTION_LEASE_SECONDS = int(os.getenv('INGESTION_LEASE_SECONDS', '120'))
    INGESTION_JOB_TIMEOUT = int(os.getenv('INGESTION_JOB_TIMEOUT', '900'))
    INGESTION_MUTATIONS_PER_MINUTE = int(os.getenv('INGESTION_MUTATIONS_PER_MINUTE', '12'))
    EMBEDDING_BATCH_SIZE = int(os.getenv('EMBEDDING_BATCH_SIZE', '24'))
    VECTOR_UPSERT_BATCH_SIZE = int(os.getenv('VECTOR_UPSERT_BATCH_SIZE', '24'))
