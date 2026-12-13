from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from starlette.datastructures import FormData
from starlette.responses import JSONResponse

from backend.controllers.http import form_fields, json_object, redirect
from backend.models.providers import get_provider_config, upsert_provider_config
from backend.runtime import settings
from backend.services.llm import test_chat_connection
from backend.sessions import flash, require_user
from backend.views.pages import render_react_page
from backend.views.presenters import provider_settings

router = APIRouter()


@router.get('/providers')
@router.post('/providers')
def providers(
    request: Request,
    current_user: dict = Depends(require_user),
    form: FormData = Depends(form_fields),
):
    user_id = int(current_user['id'])

    local_only = (
        {'ollama', 'fastembed', 'sentence-transformers'} if settings()['IS_VERCEL'] else set()
    )
    chat_options = [name for name in settings()['CHAT_PROVIDERS'] if name not in local_only]
    embedding_options = [
        name for name in settings()['EMBEDDING_PROVIDERS'] if name not in local_only
    ]
    if request.method == 'POST':
        values = {
            field: str(form.get(field, settings()['DEFAULT_' + field.upper()])).strip()
            for field in ('chat_provider', 'chat_model', 'embedding_provider', 'embedding_model')
        }
        if (
            values['chat_provider'] not in chat_options
            or values['embedding_provider'] not in embedding_options
            or not values['chat_model']
            or not values['embedding_model']
            or values['embedding_model'] == 'text-embedding-004'
        ):
            flash(
                request,
                'Select available chat and embedding providers and models for this deployment.',
                'error',
            )
            return redirect('/providers')
        previous = get_provider_config(user_id)
        upsert_provider_config(
            user_id=user_id,
            **values,
            chat_api_key=form.get('chat_api_key', ''),
            embedding_api_key=form.get('embedding_api_key', ''),
            clear_chat_key=bool(form.get('clear_chat_key')),
            clear_embedding_key=bool(form.get('clear_embedding_key')),
        )
        changed = any(
            previous[field] != values[field] for field in ('embedding_provider', 'embedding_model')
        )
        flash(
            request,
            'Settings saved. Open Upload to re-index documents for the new model.'
            if changed
            else 'Provider settings saved.',
            'success',
        )
        return redirect('/providers')

    providers = get_provider_config(user_id)
    return render_react_page(
        request,
        'providers',
        'Providers | Personal AI Bot Builder',
        providers=provider_settings(providers),
        chat_providers=chat_options,
        embedding_providers=embedding_options,
    )


@router.post('/providers/test')
def test_provider(
    current_user: dict = Depends(require_user), payload: dict | None = Depends(json_object)
):
    user_id = int(current_user['id'])

    payload = payload or {}
    provider = str(payload.get('chat_provider', '')).strip()
    model = str(payload.get('chat_model', '')).strip()
    api_key = str(payload.get('chat_api_key', '')).strip()

    if not api_key:
        current_config = get_provider_config(user_id)
        if current_config.get('chat_provider') == provider:
            api_key = current_config.get('chat_api_key', '')

    success, message = test_chat_connection(provider, model, api_key or None)
    return JSONResponse({'ok': success, 'message': message}, status_code=200 if success else 400)
