# Document ingestion

## Local setup

Install the Python dependencies from requirements.txt and requirements-local.txt in a virtual environment. Copy .env.example to .env only for a new installation. Set unique admin credentials and a random APP_SECRET_KEY of at least 32 characters. For a single host use these settings.

    BACKGROUND_INGESTION=true
    MONGODB_URI=
    DATABASE_PATH=database/local.db
    VECTOR_BACKEND=sqlite
    DEFAULT_EMBEDDING_PROVIDER=fastembed
    DEFAULT_EMBEDDING_MODEL=BAAI/bge-small-en-v1.5
    INGESTION_MAX_CONCURRENCY=1

Start both processes in the same checkout with the same environment.

    .venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
    .venv/bin/python -m services.ingestion_worker

Sign in at http://127.0.0.1:8000 and upload a TXT, PDF or DOCX. FastEmbed downloads the model on first use. Set a chat key under Providers to generate answers. CHAT_STREAM_ENABLED=true enables streaming on supported providers.

## How uploads work

FastAPI saves the document bytes, owner, embedding settings and queue entry together. POST /api/documents/upload returns 202 for new uploads. The page polls GET /api/documents/jobs/{job_id} for the signed-in owner. The worker claims queued work directly from the database, extracts text, splits it into chunks, embeds batches and indexes vectors. It publishes Ready and the chunk count together. Chat retrieves only published chunks with a compatible embedding model.

Worker leases, bounded retries, deterministic vector IDs and stored batch progress allow recovery after interruption. If a job stays queued, check that the worker is running and shares the database with FastAPI. Retry failed files from Upload. A retry uses the original embedding model with current credentials. Re-upload to change models.

## Hosting

Run both processes under supervision on one host with persistent storage for SQLite. Back up the database securely because it contains uploads, provider credentials and chat data. Existing Ready documents remain available. For separate API and worker hosts use a shared MongoDB database and hosted vector index. Provision the ingestion indexes before accepting concurrent uploads.

BACKGROUND_INGESTION=false keeps synchronous uploads for deployments without a worker. Vercel requires an external durable database and hosted vector backend for persistent use. Keep MAX_CONTENT_LENGTH_MB at 4 there to leave room for multipart encoding.
