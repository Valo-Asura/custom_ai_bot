PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bot_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE,
    bot_name TEXT NOT NULL,
    personality_prompt TEXT NOT NULL,
    tone TEXT,
    description TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS provider_configs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE,
    chat_provider TEXT NOT NULL,
    chat_model TEXT NOT NULL,
    chat_api_key TEXT,
    embedding_provider TEXT NOT NULL,
    embedding_model TEXT NOT NULL,
    embedding_api_key TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS uploaded_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    original_filename TEXT NOT NULL,
    stored_filename TEXT NOT NULL,
    file_type TEXT NOT NULL,
    pinecone_namespace TEXT NOT NULL,
    chunk_count INTEGER NOT NULL DEFAULT 0,
    uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_uploaded_documents_user_id ON uploaded_documents(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON chat_messages(user_id);

-- SQLite keeps the durable source and processing lease in the same transaction
-- as the original document metadata. Legacy documents have no matching job.
CREATE TABLE IF NOT EXISTS ingestion_jobs (
    job_id TEXT PRIMARY KEY,
    document_id INTEGER NOT NULL UNIQUE REFERENCES uploaded_documents(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    bot_id INTEGER NOT NULL,
    filename TEXT NOT NULL,
    file_type TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    content BLOB NOT NULL,
    size_bytes INTEGER NOT NULL,
    sha256 TEXT NOT NULL,
    request_id TEXT NOT NULL,
    pinecone_namespace TEXT NOT NULL,
    embedding_provider TEXT NOT NULL,
    embedding_model TEXT NOT NULL,
    status TEXT NOT NULL,
    phase TEXT NOT NULL,
    revision INTEGER NOT NULL,
    attempt_count INTEGER NOT NULL,
    delivery_attempts INTEGER NOT NULL,
    execution_id TEXT,
    worker_token TEXT,
    lease_until REAL NOT NULL,
    result_status TEXT,
    result_chunks INTEGER NOT NULL,
    chunk_count INTEGER NOT NULL,
    error_code TEXT,
    error_message TEXT,
    created_at REAL NOT NULL,
    updated_at REAL NOT NULL,
    started_at REAL,
    completed_at REAL,
    cleanup_namespace TEXT,
    UNIQUE(user_id, bot_id, sha256)
);
CREATE INDEX IF NOT EXISTS idx_ingestion_jobs_phase ON ingestion_jobs(phase, lease_until, created_at);
CREATE TABLE IF NOT EXISTS ingestion_rate_limits (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    window_start INTEGER NOT NULL,
    hits INTEGER NOT NULL
);

-- Optional SQLite vector index for a small single-host deployment.
CREATE TABLE IF NOT EXISTS local_vectors (
    namespace TEXT NOT NULL,
    vector_id TEXT NOT NULL,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    document_id INTEGER NOT NULL REFERENCES uploaded_documents(id) ON DELETE CASCADE,
    source_filename TEXT NOT NULL,
    chunk_index INTEGER NOT NULL,
    text TEXT NOT NULL,
    embedding BLOB NOT NULL,
    PRIMARY KEY (namespace, vector_id)
);
CREATE INDEX IF NOT EXISTS idx_local_vectors_document ON local_vectors(namespace, document_id);

CREATE TABLE IF NOT EXISTS worker_health (
    id INTEGER PRIMARY KEY CHECK (id=1),
    heartbeat REAL NOT NULL,
    recovered INTEGER NOT NULL DEFAULT 0
);
