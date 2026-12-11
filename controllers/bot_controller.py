from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from runtime import settings
from starlette.datastructures import FormData
from starlette.responses import JSONResponse

from services.auth_service import flash, require_user
from services.llm_service import test_chat_connection
from services.personality_service import get_profile, upsert_profile
from services.provider_service import get_provider_config, upsert_provider_config
from controllers.view_helpers import form_fields, json_object, redirect, render_react_page


router = APIRouter()


@router.get('/personality')
@router.post('/personality')
def personality(request: Request, current_user: dict = Depends(require_user), form: FormData = Depends(form_fields)):
    user_id = int(current_user['id'])

    if request.method == 'POST':
        upsert_profile(
            user_id=user_id,
            bot_name=form.get('bot_name', '').strip() or 'Personal AI Bot',
            personality_prompt=form.get('personality_prompt', '').strip()
            or "You are a helpful personal AI assistant grounded in the user's uploaded knowledge base.",
            tone=form.get('tone', '').strip(),
            description=form.get('description', '').strip(),
        )
        flash(request, 'Bot personality saved.', 'success')
        return redirect('/personality')

    profile = get_profile(user_id)
    return render_react_page(
        request,
        'personality',
        'Personality | Personal AI Bot Builder',
        profile={key: profile[key] for key in ('bot_name', 'personality_prompt', 'tone', 'description')},
    )

@router.get('/providers')
@router.post('/providers')
def providers(request: Request, current_user: dict = Depends(require_user), form: FormData = Depends(form_fields)):
    user_id = int(current_user['id'])

    if request.method == 'POST':
        clear_chat_key = bool(form.get('clear_chat_key'))
        clear_embedding_key = bool(form.get('clear_embedding_key'))
        upsert_provider_config(
            user_id=user_id,
            chat_provider=form.get('chat_provider', settings()['DEFAULT_CHAT_PROVIDER']).strip(),
            chat_model=form.get('chat_model', settings()['DEFAULT_CHAT_MODEL']).strip(),
            chat_api_key=form.get('chat_api_key', ''),
            embedding_provider=form.get(
                'embedding_provider',
                settings()['DEFAULT_EMBEDDING_PROVIDER'],
            ).strip(),
            embedding_model=form.get('embedding_model', settings()['DEFAULT_EMBEDDING_MODEL']).strip(),
            embedding_api_key=form.get('embedding_api_key', ''),
            clear_chat_key=clear_chat_key,
            clear_embedding_key=clear_embedding_key,
        )
        flash(request, 'Provider settings saved.', 'success')
        return redirect('/providers')

    providers = get_provider_config(user_id)
    # Never serialize saved provider secrets into the browser bootstrap data.
    safe_providers = {
        'chat_provider': providers['chat_provider'],
        'chat_model': providers['chat_model'],
        'has_chat_api_key': bool(providers.get('chat_api_key')),
        'embedding_provider': providers['embedding_provider'],
        'embedding_model': providers['embedding_model'],
        'has_embedding_api_key': bool(providers.get('embedding_api_key')),
    }
    return render_react_page(
        request,
        'providers',
        'Providers | Personal AI Bot Builder',
        providers=safe_providers,
        chat_providers=settings()['CHAT_PROVIDERS'],
        embedding_providers=settings()['EMBEDDING_PROVIDERS'],
    )

@router.post('/providers/test')
def test_provider(current_user: dict = Depends(require_user), payload: dict | None = Depends(json_object)):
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
