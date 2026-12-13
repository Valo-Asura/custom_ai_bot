from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from starlette.datastructures import FormData

from backend.controllers.http import form_fields, redirect
from backend.models.personality import DEFAULT_PERSONALITY, get_profile, upsert_profile
from backend.sessions import flash, require_user
from backend.views.pages import render_react_page

router = APIRouter()


@router.get('/personality')
@router.post('/personality')
def personality(
    request: Request,
    current_user: dict = Depends(require_user),
    form: FormData = Depends(form_fields),
):
    user_id = int(current_user['id'])

    if request.method == 'POST':
        upsert_profile(
            user_id=user_id,
            bot_name=form.get('bot_name', '').strip() or DEFAULT_PERSONALITY['bot_name'],
            personality_prompt=form.get('personality_prompt', '').strip()
            or DEFAULT_PERSONALITY['personality_prompt'],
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
        profile={
            key: profile[key] for key in ('bot_name', 'personality_prompt', 'tone', 'description')
        },
    )
