"""Register each HTTP controller exactly once."""

from fastapi import FastAPI

from backend.features.documents import controller as documents
from backend.features.documents import job_api

from . import admin, auth, chat, dashboard, home, personality, providers


def register_controllers(app: FastAPI) -> None:
    for controller in (
        home,
        auth,
        dashboard,
        personality,
        providers,
        documents,
        chat,
        admin,
        job_api,
    ):
        app.include_router(controller.router)
