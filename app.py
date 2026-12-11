from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from starlette.concurrency import run_in_threadpool
from starlette.datastructures import Headers, MutableHeaders
from starlette.exceptions import HTTPException
from starlette.middleware.sessions import SessionMiddleware
from starlette.responses import JSONResponse, RedirectResponse
from starlette.staticfiles import StaticFiles

from config import BASE_DIR, Config
from controllers import register_controllers
from database.db import database_scope, init_db
from services.auth_service import BrowserRedirect
from services.ingestion_protocol import validate_config


def initialize_database(config):
    with database_scope(config):
        init_db()


class RuntimeMiddleware:
    def __init__(self, app, config):
        self.app, self.config = app, config

    async def __call__(self, scope, receive, send):
        if scope['type'] != 'http':
            await self.app(scope, receive, send)
            return
        path = scope['path']
        limit = 4096 if path.startswith('/api/internal/ingestion/') else self.config['MAX_CONTENT_LENGTH']
        size = 0

        async def receive_limited():
            nonlocal size
            message = await receive()
            size += len(message.get('body', b''))
            if size > limit:
                raise HTTPException(413, 'File exceeds the upload size limit.')
            return message

        async def send_headers(message):
            if message['type'] == 'http.response.start':
                headers = MutableHeaders(scope=message)
                headers.setdefault('X-Content-Type-Options', 'nosniff')
                if path.startswith('/static/'):
                    headers['Cache-Control'] = 'public, max-age=31536000, immutable'
                elif path.startswith('/api/'):
                    headers['Cache-Control'] = 'no-store'
                    if message['status'] == 429:
                        headers['Retry-After'] = '60'
            await send(message)

        content_length = Headers(scope=scope).get('content-length', '0')
        if content_length.isdigit() and int(content_length) > limit:
            response = JSONResponse({'error': 'File exceeds the upload size limit.'}, status_code=413)
            await response(scope, receive, send_headers)
            return
        with database_scope(self.config):
            await self.app(scope, receive_limited, send_headers)


def create_app(config_object: type[Config] = Config) -> FastAPI:
    config = {key: getattr(config_object, key) for key in dir(config_object) if key.isupper()}
    validate_config(config)
    if config['VECTOR_BACKEND'] not in ('sqlite', 'pinecone'):
        raise ValueError('VECTOR_BACKEND must be sqlite or pinecone.')
    if config['VECTOR_BACKEND'] == 'sqlite' and (config['MONGODB_URI'] or config['IS_VERCEL']):
        raise ValueError('The SQLite vector index requires the local SQLite database on a persistent host.')
    Path(config['UPLOAD_FOLDER']).mkdir(parents=True, exist_ok=True)
    config['MAX_CONTENT_LENGTH'] = config['MAX_CONTENT_LENGTH_MB'] * 1024 * 1024
    if config['N8N_ENABLED']:
        config['MAX_CONTENT_LENGTH'] += 64 * 1024
    if config['N8N_ENABLED'] or config['CHAT_STREAM_ENABLED']:
        logging.getLogger('rag').setLevel(logging.INFO)
        for name in ('services.ingestion_processing', 'services.embedding_service', 'services.rag_service'):
            logging.getLogger(name).setLevel(logging.INFO)

    @asynccontextmanager
    async def lifespan(_app):
        await run_in_threadpool(initialize_database, config)
        yield

    app = FastAPI(title='Personal RAG AI Bot Builder', lifespan=lifespan, redirect_slashes=False)
    app.state.settings = config
    app.add_middleware(SessionMiddleware, secret_key=config['SECRET_KEY'],
                       https_only=config['SESSION_COOKIE_SECURE'], same_site=config['SESSION_COOKIE_SAMESITE'].lower())
    app.add_middleware(RuntimeMiddleware, config=config)

    @app.exception_handler(BrowserRedirect)
    async def browser_redirect(_request: Request, exc: BrowserRedirect):
        return RedirectResponse(exc.location, status_code=302)

    @app.exception_handler(HTTPException)
    async def http_error(request: Request, exc: HTTPException):
        key = 'error' if request.url.path.startswith('/api/') else 'detail'
        return JSONResponse({key: exc.detail}, status_code=exc.status_code, headers=exc.headers)

    app.mount('/static', StaticFiles(directory=BASE_DIR / 'static'), name='static')
    register_controllers(app)
    return app


app = create_app()
