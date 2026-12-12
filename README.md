# Personal RAG AI Bot Builder

A lightweight FastAPI app for building personal AI assistants that answer from uploaded documents.

Users can create a bot profile, choose AI providers, upload PDF/DOCX/TXT files, and chat against a private knowledge base.

Live app:

```text
https://personal-ai-bot-builder-sigma.vercel.app
```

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

## Stack

| Layer | Tech |
| --- | --- |
| App | FastAPI application factory |
| Controllers | Route modules in `controllers/` |
| Views | React pages bootstrapped by FastAPI from `templates/react_page.html` |
| Services | Business logic in `services/` |
| UI | React, Vite, CSS design tokens |
| Auth | Signed Starlette sessions, user/admin guards |
| Data | MongoDB Atlas in production, SQLite locally |
| Vector DB | SQLite for a small local index or Pinecone for hosted deployments |
| Documents | pypdf, python-docx, TXT parser |
| Chunking | `langchain-text-splitters` |
| Chat | Groq, OpenRouter, Gemini, Hugging Face, Ollama |
| Embeddings | Gemini, Hugging Face, Pinecone, Ollama, sentence-transformers, FastEmbed |
| Deploy | [Compute Engine with a Python worker](deploy/gce/README.md) or Vercel Python Functions |

## Project Structure

```text
app.py                 # FastAPI app factory and bootstrap
config.py              # Runtime config and environment defaults
controllers/           # Route handlers grouped by workflow
database/              # SQLite schema plus MongoDB/SQLite adapter layer
services/              # Auth, RAG, provider, document, and vector logic
templates/             # FastAPI-to-React bootstrap shell
frontend/src/           # React application and page components
frontend/package.json   # Frontend dependencies and Vite commands
static/style.css        # Theme styles and design tokens
static/dist/            # Built React assets served by FastAPI and Vercel
docs/screenshots/      # README screenshots
uploads/               # Local upload folder; ignored except .gitkeep
```

The FastAPI application remains the backend for sessions, forms, uploads, and service calls. React renders the interface from page data supplied by FastAPI, while the existing routes and server-side workflows remain in place.

The backend structure follows a practical MVC split:

- **Controllers:** request/response flow only
- **Views:** React components in `frontend/src/`, with FastAPI-provided page data
- **Model/Data:** `database/` persistence adapter plus service-layer domain operations

## Workflow

```mermaid
flowchart LR
    A[Upload file] --> B[Extract text]
    B --> C[Split chunks]
    C --> D[Create embeddings]
    D --> E[SQLite or Pinecone vector index]
    F[Ask question] --> G[Embed query]
    G --> H[Retrieve chunks]
    H --> I[Build prompt]
    I --> J[Generate answer]
```

For credential-free local ingestion, use the [FastEmbed and SQLite setup](docs/ingestion.md#local-setup). Enable [background document ingestion](docs/ingestion.md) to queue uploads in SQLite or MongoDB, and process them directly in a dedicated Python worker. The synchronous upload path is available when the feature flag is off.

## Performance Notes

- Static CSS/JS is served with immutable cache headers.
- UI uses system fonts, so no remote font request is needed.
- Page-load animation was removed to avoid first-paint work and screenshot fade.
- React page components and interactions live in `frontend/src/main.jsx`.
- Vite bundles the React app into `static/dist/` for FastAPI and Vercel.
- Chat defaults are tuned for Vercel free-tier response time: shorter HTTP read timeout, smaller answer token budget, and fewer retrieved chunks.
- Local-only providers fail fast on Vercel instead of hanging.
- SQLite fallback creates its schema on connection, so local/dev fallback recovers if the generated DB file is removed.

## Local Setup

From the project folder:

```bash
cd /path/to/custom_ai_bot
```

Install the Python dependencies and build the React frontend:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
cd frontend
npm install
npm run build
cd ..
```

Run locally:

```bash
.venv/bin/uvicorn app:app --host 127.0.0.1 --port 8000
```

Open:

```text
http://127.0.0.1:8000
```

Default local admin credentials come from environment variables:

```bash
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

## Required Environment

```bash
APP_SECRET_KEY=replace-me
MONGODB_URI=mongodb+srv://...
MONGODB_DB_NAME=personal-ai-bot-builder

GROQ_API_KEY=...
GEMINI_API_KEY=...
PINECONE_API_KEY=...
PINECONE_INDEX_NAME=personal-ai-bot

DEFAULT_CHAT_PROVIDER=groq
DEFAULT_CHAT_MODEL=llama-3.3-70b-versatile
DEFAULT_EMBEDDING_PROVIDER=gemini
DEFAULT_EMBEDDING_MODEL=gemini-embedding-001
```

The generated `static/dist/` bundle is served by FastAPI. Rebuild it after frontend changes and before deploying to Vercel.

For first MongoDB setup:

```bash
MONGO_AUTO_CREATE_INDEXES=1
```

After indexes exist on production:

```bash
MONGO_AUTO_CREATE_INDEXES=0
```

## Deploy

```bash
npx vercel deploy --prod
```

The project includes:

- `vercel.json` for Python function routing and static cache headers
- `.vercelignore` to keep local env files, virtualenvs, SQLite DB files, and uploads out of deployments
- `.gitignore` to keep generated runtime files out of Git

## Health Check

```bash
curl /healthz
curl /healthz?deep=1
```

`/healthz` is shallow and fast. `?deep=1` checks remote dependencies.

If MongoDB is unavailable, the app falls back to SQLite so the UI can still load. For durable production data, fix the MongoDB connection and verify `/healthz?deep=1`.

## Limits

- 2 uploaded documents per account
- 5 MB max per file
- 5 user chat messages per account
- Uploaded filenames are sanitized
- Pinecone retrieval is scoped to the account, compatible embedding model, and published documents

## Notes For Maintenance

- Keep route handlers in `controllers/`.
- Keep external API and RAG behavior in `services/`.
- Keep database query compatibility in `database/db.py`.
- Do not commit `.env`, `.env.local`, `database/*.db`, virtualenv folders, or uploaded files.
