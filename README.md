# Personal RAG AI Bot Builder

Build a personal assistant that answers questions using uploaded TXT, PDF and DOCX files. FastAPI serves the React interface and manages sessions. A Python worker indexes documents for retrieval.

[Local app](http://127.0.0.1:8000) · [Vercel site](https://personal-ai-bot-builder-sigma.vercel.app) · [Document ingestion](docs/ingestion.md)

## Project structure

This project uses **MVC with a service layer**. Documents are the first feature grouped by business responsibility. Other features keep their existing layer folders until they need substantial changes. Each screen has a React page, and FastAPI controllers handle its HTTP requests. Models own queries and stored records. Services coordinate tasks that involve multiple models or an AI provider.

```text
app.py                         ASGI entry point for Uvicorn and Vercel
backend/
  application.py               FastAPI factory, startup and router registration
  config.py                    Environment settings and validation
  middleware.py                Request limits and response headers
  runtime.py                   Per-operation configuration and database state
  sessions.py                  Login session, access checks and flash messages
  controllers/                 HTTP routes grouped by feature
  features/documents/          Upload routes, job API, indexing, monitoring and persistence
  models/                      Users, profiles, providers, messages and vector adapters
  database/                    SQLite schema, connections and MongoDB adapter
  services/                    Authentication, uploads, indexing, retrieval and LLM calls
  views/                       Browser-safe response fields and HTML shell
  workers/                     Independent ingestion process
frontend/src/
  features/documents/          Upload page and its job API client
  pages/                       Other React screens
  components/                  Shared navigation, chat bubbles and loading indicators
  api/                         HTTP requests, upload progress and streamed chat
  hooks/                       Client-side navigation and page loading
  config/                      Provider and model choices
  styles/                      Source CSS
static/dist/                   Generated JavaScript and CSS served by FastAPI
tests/                         Python unittest suite
scripts/                       Offline ingestion benchmark
docs/                          Ingestion guide and screenshots
deploy/gce/                    Optional single-host deployment scripts
```

Local SQLite files stay in `database/` at the project root. The schema and connection code live in `backend/database/`. Git ignores the local data, uploaded files and secrets.

### Where to make a change

| Task | Start here | Related code |
| --- | --- | --- |
| Change the Personality form | [PersonalityPage.jsx](frontend/src/pages/PersonalityPage.jsx) | [Controller](backend/controllers/personality.py) and [profile model](backend/models/personality.py) |
| Change the fields returned to a browser | [Presenters](backend/views/presenters.py) | [Page rendering](backend/views/pages.py) |
| Change upload validation | [Upload service](backend/features/documents/uploads.py) | [Upload page](frontend/src/features/documents/UploadPage.jsx) |
| Change how jobs are claimed or retried | [Job model](backend/features/documents/jobs.py) | [Worker](backend/workers/ingestion.py) |
| Change the prompt or retrieval logic | [RAG service](backend/services/rag.py) | [LLM providers](backend/services/llm.py) and [vector access](backend/models/vectors.py) |

### How an upload reaches Ready

```mermaid
flowchart LR
    UI[React Upload page] -->|POST file| API[Jobs controller]
    API --> Ingest[Ingestion service]
    Ingest -->|Queue| Jobs[(Job records)]
    Worker[Python worker] -->|Claim job| Jobs
    Worker --> Process[Extract, split and embed]
    Process --> Index[(Vector index)]
    Process -->|Publish Ready and chunk count| Jobs
    UI -->|GET status| API
    API -->|Read status| Jobs
```

React can change how progress is displayed without changing indexing. Both regular and streaming chat use the same retrieval code. The worker also runs independently of web requests. These are the reasons to keep services and a worker alongside MVC.

## Local setup

Use Python 3.11 or newer and a Node.js version compatible with the project's Vite release. Run these commands from the repository root on macOS or Linux.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt -r requirements-local.txt
test -f .env || cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
```

For a fresh installation, set a unique `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`. Generate an `APP_SECRET_KEY` with `.venv/bin/python -c "import secrets; print(secrets.token_hex(32))"`. Preserve existing credentials on an existing installation.

Apply the [SQLite and FastEmbed settings](docs/ingestion.md#local-setup). Keep any existing database path to retain local accounts and uploaded data. Before starting the services, run `.venv/bin/python -m backend.credentials` to prepare the local encryption key and migrate existing provider credentials. Read [credential setup](docs/credentials.md) before upgrading a hosted installation. Start each process in its own terminal.

**Web app**

```bash
.venv/bin/python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

**Background worker** with `BACKGROUND_INGESTION=true`

```bash
.venv/bin/python -m backend.workers.ingestion
```

Sign in at [localhost](http://127.0.0.1:8000), select a chat provider under **Providers**, and upload a document. FastEmbed downloads its model on first use. A chat provider is required to generate answers. The synchronous upload path is available with `BACKGROUND_INGESTION=false`.

## Checks and maintenance

[CI](.github/workflows/ci.yml) runs on pushes and pull requests. It validates the frontend build against the checked-in assets, checks formatting, runs SQLite and disposable MongoDB tests, and exercises login, navigation, upload, re-indexing and chat in Chromium. It does not deploy. To run the same browser checks locally, install `requirements-dev.txt`, run `.venv/bin/python -m playwright install chromium`, and set `RUN_BROWSER_TESTS=1` for unittest discovery.


```bash
.venv/bin/python -m unittest discover -s tests
.venv/bin/python scripts/benchmark_ingestion.py --runs 1 --paragraphs 12 --delay-ms 1
curl -fsS http://127.0.0.1:8000/healthz
```

- Tests use isolated databases and mock external AI calls. MongoDB integration checks run only when `INGESTION_TEST_MONGO_URI` points to a test instance.
- Use `ruff.toml` for Python formatting and `frontend/.prettierrc.json` for JavaScript and JSX. Rebuild with `npm run build --prefix frontend` after editing frontend source. Update the asset version in [the HTML shell](backend/views/templates/react_page.html) when replacing an immutable bundle.
- Use `/healthz` for process liveness and `/readyz` for readiness. Worker status is also visible in Admin. Use `/healthz?deep=1` to check remote dependencies. Verify background processing with an actual upload.
- Keep provider secrets out of responses and logs. Saved keys use authenticated encryption. Back up the encryption key separately from the database.

## Hosting

Use a persistent disk for SQLite and run the API and worker on the same machine. See the [single-host deployment notes](deploy/gce/README.md). For a separate worker host, use a shared MongoDB database and hosted vector index. Create the MongoDB indexes before serving concurrent requests.

The Vercel entry point is `app.py`. Its temporary filesystem cannot preserve a local SQLite database across deployments. See [hosting and worker requirements](docs/ingestion.md#hosting).

## Screenshots

| Login | Dashboard |
| --- | --- |
| ![Login screen](docs/screenshots/01-login.png) | ![Dashboard](docs/screenshots/02-dashboard.png) |

| Providers | Upload |
| --- | --- |
| ![Provider setup](docs/screenshots/03-provider-setup.png) | ![Document upload](docs/screenshots/04-document-upload.png) |

| Chat | Personality |
| --- | --- |
| ![Chat workflow](docs/screenshots/05-chat-workflow.png) | ![Personality setup](docs/screenshots/06-personality.png) |
