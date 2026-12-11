# Background document ingestion

`N8N_ENABLED=false` keeps the existing synchronous upload form. With the flag enabled, FastAPI commits an upload and a job together, then returns HTTP 202. The React upload page shows each file's stage, supports retry, and reloads jobs when the user returns. Chat continues to call FastAPI directly. An account has one bot, so `bot_id` is the authenticated user ID.

```mermaid
sequenceDiagram
    participant UI as Upload page
    participant API as FastAPI
    participant DB as SQLite / MongoDB
    participant W as Python worker
    participant N as n8n
    UI->>API: Authenticated file upload
    API->>DB: Persist bytes, ownership, checksum and job
    API-->>UI: 202 with job ID
    W->>DB: Reserve pending delivery
    W->>N: Authenticated webhook with opaque identifiers
    N-->>W: 202 after envelope validation
    N->>API: Claim job and request processing
    W->>DB: Acquire processing lease and read bytes
    W->>W: Extract, split, embed and index vectors
    W->>DB: Record stages and processing outcome
    N->>API: Poll status with attempt lease
    API-->>N: Signed terminal receipt
    N->>API: Return receipt to finalize
    UI->>API: Poll owner-scoped job status
```

The dedicated `ingestion-worker` process dispatches outbox entries and runs a bounded number of document processors per worker process. Restarting FastAPI, the worker or n8n can produce duplicate deliveries. Atomic claims, leases, deterministic vector identifiers and conditional finalization allow redelivery. The Python worker owns retry limits and provider backoff. The n8n HTTP nodes use ten-second request timeouts and a polling interval of ten seconds, with a 30-minute workflow timeout. Set the workflow timeout above `INGESTION_JOB_TIMEOUT` plus scheduling and polling delays. The error workflow sends the failed execution ID to FastAPI for correlation. If the callback never arrives, the worker publishes its recorded result after the receipt window expires. Pinecone indexing is eventually consistent. With the local SQLite index, vectors are searchable as soon as the job is Ready.

## Local setup

Use Python 3.10+ and Node.js 24. From the repository root, run the following in a fresh checkout.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
npm ci --prefix frontend
npm run build --prefix frontend
cp -n .env.example .env
```

Set `N8N_ENABLED=true` in `.env`. Set `N8N_WEBHOOK_URL=http://127.0.0.1:5678/webhook/rag-document-ingestion`. Generate four independent values and assign them to `APP_SECRET_KEY`, `N8N_WEBHOOK_SECRET`, `N8N_INTERNAL_SECRET` and `N8N_CALLBACK_SECRET`. Each invocation prints a new value.

```sh
python -c 'import secrets; print(secrets.token_hex(32))'
```

For local ingestion with no external credentials, install the optional model runtime.

```sh
.venv/bin/python -m pip install -r requirements-local.txt
```

Set these values in `.env` and leave `MONGODB_URI` empty. FastEmbed downloads the small model on first use and then caches it locally. The SQLite index uses cosine similarity and is intended for small, single-host collections.

```dotenv
DATABASE_PATH=database/local.db
VECTOR_BACKEND=sqlite
DEFAULT_EMBEDDING_PROVIDER=fastembed
DEFAULT_EMBEDDING_MODEL=BAAI/bge-small-en-v1.5
```

For a hosted index, set `VECTOR_BACKEND=pinecone`, `PINECONE_API_KEY`, and the index settings. Configure a chat provider in Settings to generate answers. [FastEmbed model registry](https://qdrant.tech/documentation/embeddings/fastembed/)

 Keep the existing embedding provider, model and index dimension when upgrading a populated installation. Use the same environment and durable SQLite database path for FastAPI and its worker on one host. For multiple hosts use the same MongoDB database. When enabling the feature with MongoDB, the application's database identity must be able to create the ingestion indexes on `uploaded_documents`. The asynchronous upload source is stored in the database, so neither n8n nor the worker needs a shared uploads folder for new jobs. Protect database backups and access as you would uploaded documents. Existing legacy documents keep their original storage and remain searchable. Upload checksum deduplication covers background jobs. Legacy records did not store checksums.

Open three terminals from the repo root. Launch n8n first, configure the two workflows below, then start FastAPI and its worker.

```sh
# Terminal 1, local n8n
N8N_LISTEN_ADDRESS=127.0.0.1 npm exec --yes --package=n8n@2.50.9 -- n8n start
```

```sh
# Terminal 2
.venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
```

```sh
# Terminal 3
.venv/bin/python -m services.ingestion_worker
```

Open the local n8n editor at `http://localhost:5678`. Sign in to the FastAPI app at `http://127.0.0.1:8000` and upload a small TXT document. Check for a transition to Ready before asking a question about its contents.

### Mac services already configured for this checkout

The local n8n profile and launch logs are under `~/.local/share/custom-ai-bot-n8n/`. Its owner login is in `owner-login.txt`. The app administrator login is in `app-login.txt`. Both files have owner-only permissions.

```sh
launchctl list com.vimal.custom-ai-bot.n8n
launchctl list com.vimal.custom-ai-bot.api
launchctl list com.vimal.custom-ai-bot.worker
```

These are running in the current macOS login session. If stopped, use the three commands above to start the services manually. The installed n8n runner reuses the configured profile with `~/.local/share/custom-ai-bot-n8n/run-n8n start`.

## Import and bind the workflows

The exports target n8n **2.50.9** and use built-in nodes. Import them into the same n8n project. Existing n8n Cloud installations can use the editor's **Import from File** option. Use an HTTPS backend origin reachable from that instance. For self-hosted n8n in a container, `127.0.0.1` refers to the container. Use your private service address or TLS reverse proxy for the FastAPI origin. Restrict traffic to the internal API to the n8n service where your network allows it. [Webhook configuration](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/)

1. Create two **Header Auth** credentials in n8n. For `RAG Webhook header`, enter `X-Ingestion-Webhook` as the header name and the value of `N8N_WEBHOOK_SECRET`. For `RAG Internal header`, enter `X-Ingestion-Key` and the value of `N8N_INTERNAL_SECRET`. The receipt-signing secret and model-provider credentials belong only to FastAPI and the Python worker.
2. Import `workflows/n8n/error.json`. In **Backend origin**, enter the fixed FastAPI origin without a trailing slash. In **Report workflow failure**, select `RAG Internal header`. Save the workflow.
3. Import `workflows/n8n/ingestion.json`. Set its **Backend origin** to the same value. Bind `RAG Webhook header` to **Receive ingestion job**. Bind `RAG Internal header` to **Claim job**, **Request processing**, **Read processing status** and **Confirm processing result**.
4. Under the ingestion workflow's **Settings → Error Workflow**, select **RAG — Ingestion Workflow Errors**. Save and publish. Verify that the Webhook node's **Production URL** matches `N8N_WEBHOOK_URL` exactly. The `/webhook-test/` URL is for manual editor sessions only. [Error workflows](https://docs.n8n.io/flow-logic/error-handling/)

Keep the webhook and backend origin fixed in trusted configuration. The payload carries IDs. It cannot choose a URL or storage path. The backend verifies the IDs against its stored record; a receipt binds the outcome to the current job, attempt and timestamp. The workflows turn off execution payload retention and progress snapshots. Restrict editor and database access because live executions handle authentication headers and short-lived leases.

## Deployment and verification

Run the worker as a supervised, continuously running process with graceful restart, using the same code and secrets as the web process. Vercel Functions can serve the API with durable MongoDB. Run the worker on a separate long-lived host. Use `MAX_CONTENT_LENGTH_MB=4` for Vercel's default 4.5 MB request limit, which includes multipart framing. Set a strong admin password for new installations and use TLS on each network hop outside loopback. Restrict n8n editor access separately from the production webhook. For cutover or rollback, drain outstanding jobs before switching the feature flag off. [Vercel Functions limits](https://vercel.com/docs/functions/limitations)

`INGESTION_MAX_CONCURRENCY`, `INGESTION_MAX_RETRIES`, `INGESTION_POLL_INTERVAL`, `INGESTION_LEASE_SECONDS`, `INGESTION_JOB_TIMEOUT`, `N8N_REQUEST_TIMEOUT`, `EMBEDDING_BATCH_SIZE` and `VECTOR_UPSERT_BATCH_SIZE` are set in `.env.example`. Begin with one worker on a laptop. A queued job with no webhook traffic points to the worker or webhook URL. A claimed job that never enters processing points to the internal credential, backend origin or worker. Use the job ID, request ID and n8n execution ID for diagnosis. Retry re-extracts the original document, skips fully indexed batches with matching content, and uses its upload-time provider and model with current credentials. If you change models, upload again with the new model after deleting the old document. Older vectors without a stored embedding identity must be reindexed before changing away from their original model.

```sh
rag_test_dir="$(mktemp -d)"
N8N_ENABLED=false MONGODB_URI='' DATABASE_URL='' DATABASE_PATH="$rag_test_dir/app.db" \
  UPLOAD_FOLDER="$rag_test_dir/uploads" .venv/bin/python -m unittest discover -s tests -v
.venv/bin/python scripts/benchmark_ingestion.py --runs 5
```

For a disposable n8n smoke run, use an installed n8n 2.50.9 executable and Node.js 24 on `PATH`. The test imports synthetic credentials, publishes both workflows in a fresh temporary SQLite profile, and sends real HTTP requests to loopback. Its Python endpoint double supplies processing results without provider calls.

```sh
N8N_BINARY="$(command -v n8n)" .venv/bin/python -m unittest discover -s tests -p test_n8n_workflows.py -v
```

## Chat and measurement

Set `CHAT_STREAM_ENABLED=true` to stream partial answers from Groq and OpenRouter to the existing chat page. Other configured providers send one answer. JSON clients continue to receive the existing response shape. Python owns retrieval, generation and timing logs. Upstream token and cost fields are logged when supplied by a streaming provider. [Groq streaming](https://console.groq.com/docs/text-chat) · [OpenRouter streaming](https://learn.openrouter.ai/courses/first-request/stream-it)

The benchmark runs the synchronous and background FastAPI paths against the same TXT fixture with isolated SQLite job storage and provider doubles. It reports latency, embedding and indexing rates, request counts, peak Python allocations, and chat latency. The worker run exercises FastAPI claim, process, and signed callback endpoints directly. n8n polling, paid-provider response time, semantic accuracy, and production throughput require separate measurements.

## Keep FastAPI local with n8n Cloud

Import `workflows/n8n/cloud-ingestion.json` into your n8n Cloud workspace. In **Receive Mac ingestion event**, select **Header Auth** and bind a dedicated credential with header name `X-Ingestion-Webhook`. Set its value to the Mac's `N8N_WEBHOOK_SECRET`. The editor may preselect an existing credential on import, so check the binding before publishing.

In the workflow settings, choose **Do not save** for successful, failed, and manual executions and for execution progress. Some editor imports only carry over nodes and connections. Set the timeout to one minute and publish. Copy the webhook node's production URL.

On the Mac, set `N8N_TRANSPORT=outbound` and `N8N_WEBHOOK_URL` to that HTTPS URL. Restart the API and worker. Leave SQLite and the local vector settings in place. In outbound mode the Mac sends an authenticated claim request and a signed result for each document. The Cloud workflow receives opaque job and request IDs and acknowledges the result. FastAPI's inbound workflow endpoints are disabled. A job reaches Ready after the Mac verifies the acknowledgment, or becomes retryable if confirmation times out. The Mac keeps all file bytes, extracted text, embeddings, and SQLite records.
