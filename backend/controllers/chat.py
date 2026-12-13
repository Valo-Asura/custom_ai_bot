from __future__ import annotations

import json

from fastapi import APIRouter, Depends, Request
from starlette.responses import JSONResponse, StreamingResponse

from backend.controllers.http import chat_payload, is_json, redirect
from backend.models.messages import clear_chat_messages, list_chat_messages
from backend.runtime import settings
from backend.services.rag import chat_with_bot, message_limit_error, stream_chat_events
from backend.sessions import flash, require_user
from backend.views.pages import render_react_page
from backend.views.presenters import public_message


def _limit_response(request: Request, message: str):
    if is_json(request):
        return JSONResponse({'ok': False, 'error': message}, status_code=400)
    flash(request, message, 'error')
    return redirect('/chat')


router = APIRouter()


@router.get('/chat')
def chat(request: Request, current_user: dict = Depends(require_user)):
    return render_react_page(
        request,
        'chat',
        'Chat | RAG Bot Builder',
        streamEnabled=settings()['CHAT_STREAM_ENABLED'],
        messages=[
            public_message(message) for message in list_chat_messages(int(current_user['id']))
        ],
    )


@router.post('/chat/send')
def chat_send(
    request: Request, current_user: dict = Depends(require_user), payload=Depends(chat_payload)
):
    user_id = int(current_user['id'])

    question = str(payload.get('message', ''))

    error = message_limit_error(user_id, question)
    if error:
        return _limit_response(request, error)

    if (
        settings()['CHAT_STREAM_ENABLED']
        and is_json(request)
        and 'application/x-ndjson' in request.headers.get('accept', '')
    ):
        return stream_chat(user_id, question.strip())

    try:
        result = chat_with_bot(user_id, question)
    except Exception as exc:
        if is_json(request):
            return JSONResponse({'ok': False, 'error': str(exc)}, status_code=400)
        flash(request, f'Chat failed: {exc}', 'error')
        return redirect('/chat')

    if is_json(request):
        return JSONResponse(
            {'ok': True, 'answer': result['answer'], 'context_count': len(result['context_chunks'])}
        )

    return redirect('/chat')


@router.post('/chat/clear')
def chat_clear(request: Request, current_user: dict = Depends(require_user)):
    clear_chat_messages(int(current_user['id']))
    flash(request, 'Chat history cleared.', 'success')
    return redirect('/chat')


def stream_chat(user_id: int, question: str):
    def ndjson():
        for event in stream_chat_events(user_id, question):
            yield json.dumps(event, ensure_ascii=False) + '\n'

    return StreamingResponse(
        ndjson(),
        media_type='application/x-ndjson',
        headers={'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no'},
    )
