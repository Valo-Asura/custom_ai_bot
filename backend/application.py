from __future__ import annotations

import logging
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from starlette.concurrency import run_in_threadpool
from starlette.exceptions import HTTPException
from starlette.middleware.sessions import SessionMiddleware
from starlette.responses import JSONResponse, RedirectResponse
from starlette.staticfiles import StaticFiles

from backend.config import BASE_DIR, Config, load_settings
from backend.controllers import register_controllers
from backend.credentials import CredentialError
from backend.database.connection import database_scope, init_db
from backend.middleware import RuntimeMiddleware
from backend.sessions import BrowserRedirect


def initialize_database(config):
    with database_scope(config):
        init_db()


def create_app(config_object: type[Config] = Config) -> FastAPI:
    config = load_settings(config_object)
    Path(config['UPLOAD_FOLDER']).mkdir(parents=True, exist_ok=True)
    if config['BACKGROUND_INGESTION'] or config['CHAT_STREAM_ENABLED']:
        logging.getLogger('rag').setLevel(logging.INFO)
        logging.getLogger('backend.services').setLevel(logging.INFO)

    @asynccontextmanager
    async def lifespan(_app):
        await run_in_threadpool(initialize_database, config)
        yield

    app = FastAPI(title='Personal RAG AI Bot Builder', lifespan=lifespan, redirect_slashes=False)
    app.state.settings = config
    app.add_middleware(
        SessionMiddleware,
        secret_key=config['SECRET_KEY'],
        https_only=config['SESSION_COOKIE_SECURE'],
        same_site=config['SESSION_COOKIE_SAMESITE'].lower(),
    )
    app.add_middleware(RuntimeMiddleware, config=config)

    @app.exception_handler(CredentialError)
    async def credentials_unavailable(_request: Request, exc: CredentialError):
        return JSONResponse({'error': str(exc)}, status_code=503)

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
