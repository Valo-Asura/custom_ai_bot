from __future__ import annotations

import json
import logging
from time import perf_counter
from uuid import uuid4

from fastapi import APIRouter, Depends, Request
from runtime import settings
from starlette.responses import JSONResponse, StreamingResponse

from database.db import get_db
from services.auth_service import flash, require_user
from services.rag_service import chat_with_bot, list_chat_messages, prepare_chat, save_exchange
from services.llm_service import stream_response
from controllers.view_helpers import chat_payload, is_json, redirect, render_react_page


def _message_limit_error(request: Request, message: str):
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
            {key: message[key] for key in ('id', 'role', 'content')}
            for message in list_chat_messages(int(current_user['id']))
        ],
    )

@router.post('/chat/send')
def chat_send(request: Request, current_user: dict = Depends(require_user), payload = Depends(chat_payload)):
    user_id = int(current_user['id'])

    question = str(payload.get('message', ''))

    if len(question.split()) > 40:
        return _message_limit_error(request, 'Message too long: Please keep your message under 40 words.')

    messages = list_chat_messages(user_id)
    user_message_count = sum(1 for message in messages if message.get('role') == 'user')
    if user_message_count >= 5:
        return _message_limit_error(request, 'Account limit reached: Maximum of 5 messages allowed per account.')

    if settings()['CHAT_STREAM_ENABLED'] and is_json(request) and 'application/x-ndjson' in request.headers.get('accept', ''):
        return stream_chat(user_id, question.strip())

    try:
        result = chat_with_bot(user_id, question)
    except Exception as exc:
        if is_json(request):
            return JSONResponse({'ok': False, 'error': str(exc)}, status_code=400)
        flash(request, f'Chat failed: {exc}', 'error')
        return redirect('/chat')

    if is_json(request):
        return JSONResponse({'ok': True, 'answer': result['answer'], 'context_count': len(result['context_chunks'])})

    return redirect('/chat')

@router.post('/chat/clear')
def chat_clear(request: Request, current_user: dict = Depends(require_user)):
    db = get_db()
    db.execute('DELETE FROM chat_messages WHERE user_id = ?', (int(current_user['id']),))
    db.commit()
    flash(request, 'Chat history cleared.', 'success')
    return redirect('/chat')


def stream_chat(user_id, question):
    def event(**fields):
        return json.dumps(fields, ensure_ascii=False) + '\n'

    def stream():
        request_id = uuid4().hex
        started = perf_counter()
        chunks, usage = [], {}
        ttft = None
        try:
            arguments, context = prepare_chat(user_id, question)
            retrieved = perf_counter()
            for delta, reported in stream_response(**arguments):
                usage.update(reported)
                if delta:
                    if ttft is None:
                        ttft = (perf_counter() - started) * 1000
                    chunks.append(delta)
                    yield event(delta=delta)
            answer = ''.join(chunks).strip()
            if not answer:
                yield event(error='Chat provider returned an empty response.')
                return
            save_exchange(user_id, question, answer)
            logging.getLogger('rag').info('chat_stream_complete request_id=%s retrieval_ms=%.1f ttft_ms=%.1f duration_ms=%.1f usage=%s',
                            request_id, (retrieved - started) * 1000, ttft, (perf_counter() - started) * 1000, usage)
            yield event(done=True, context_count=len(context))
        except Exception as exc:
            logging.getLogger('rag').warning('chat_stream_failed request_id=%s error_type=%s', request_id, type(exc).__name__)
            yield event(error='Chat could not complete. Check your provider settings and try again.')

    return StreamingResponse(stream(), media_type='application/x-ndjson',
                    headers={'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no'})
