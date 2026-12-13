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

Run `.venv/bin/python -m backend.credentials` once after configuration. See [credential setup](credentials.md). Start both processes in the same checkout with the same environment.

    .venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
    .venv/bin/python -m backend.workers.ingestion

Sign in at http://127.0.0.1:8000 and upload a TXT, PDF or DOCX. FastEmbed downloads the model on first use. Set a chat key under Providers to generate answers. CHAT_STREAM_ENABLED=true enables streaming on supported providers.

## How uploads work

FastAPI saves the document bytes, owner, embedding settings and queue entry together. POST /api/documents/upload returns 202 for new uploads. The page polls GET /api/documents/jobs/{job_id} for the signed-in owner. The worker claims queued work directly from the database, extracts text, splits it into chunks, embeds batches and indexes vectors. It publishes Ready and the chunk count together. Chat retrieves only published chunks with a compatible embedding model.

Worker leases, bounded retries, deterministic vector IDs and stored batch progress allow recovery after interruption. If a job stays queued, check that the worker is running and shares the database with FastAPI. Retry failed files from Upload. A retry uses the original embedding model with current credentials. After an embedding change, use **Re-index** on Upload or submit the same file again. The job uses its existing source and document slot. It keeps the previous index until publication succeeds. Switching back to the previous model can restore retrieval after a failed replacement. Cleanup of superseded vectors is retried by the worker. A fixed-dimension hosted index still requires a compatible model.

For synchronous uploads, resubmit the original file after changing models. When a batch fails, the app attempts to delete its vectors. If the index is unavailable, the incomplete row remains visible for **Delete** to retry cleanup. It is excluded from retrieval.

## Monitoring and recovery

The worker updates a shared heartbeat and reclaims expired processing leases. `INGESTION_STALL_SECONDS` defaults to 60 seconds and must exceed the poll interval. Upload shows delayed jobs, and Admin shows heartbeat age, queue wait, expired leases and the recovery count. A stopped worker needs its process supervisor to restart it. If it remains offline, check the supervisor and ensure the API and worker share the same database, vector backend and encryption key.

`/healthz` returns the process health report, including worker status. `/readyz` returns 503 when a required dependency or worker is unhealthy. Synchronous mode has no worker requirement.

## Hosting

Run both processes under supervision on one host with persistent storage for SQLite. Back up the database securely because it contains uploads, provider credentials and chat data. Existing Ready documents remain available. For separate API and worker hosts use a shared MongoDB database and hosted vector index. Provision the ingestion indexes before accepting concurrent uploads.

BACKGROUND_INGESTION=false keeps synchronous uploads for deployments without a worker. Vercel requires an external durable database and hosted vector backend for persistent use. Keep MAX_CONTENT_LENGTH_MB at 4 there to leave room for multipart encoding.
