from fastapi import FastAPI

from controllers import admin_controller, auth_controller, bot_controller, chat_controller, core_controller, dashboard_controller, document_controller
from controllers.ingestion_controller import api, internal


def register_controllers(app: FastAPI) -> None:
    for controller in (core_controller, auth_controller, dashboard_controller, bot_controller,
                       document_controller, chat_controller, admin_controller):
        app.include_router(controller.router)
    app.include_router(api)
    app.include_router(internal)
