from __future__ import annotations

from fastapi import APIRouter, Depends, Request

from backend.features.documents.repository import list_user_documents
from backend.models.messages import list_chat_messages
from backend.models.personality import get_profile
from backend.models.providers import get_provider_config
from backend.sessions import require_user
from backend.views.pages import render_react_page
from backend.views.presenters import public_document, public_message, public_providers

router = APIRouter()


@router.get('/dashboard')
def dashboard(request: Request, current_user: dict = Depends(require_user)):
    user_id = int(current_user['id'])
    provider_config = get_provider_config(user_id)
    profile = get_profile(user_id)
    return render_react_page(
        request,
        'dashboard',
        'Dashboard | RAG Bot Builder',
        profile={key: profile[key] for key in ('bot_name', 'tone', 'description')},
        providers=public_providers(provider_config),
        documents=[public_document(document) for document in list_user_documents(user_id)],
        messages=[public_message(message) for message in list_chat_messages(user_id, limit=4)],
    )
