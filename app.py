"""ASGI entry point for Uvicorn and Vercel."""

from backend.application import create_app

app = create_app()
