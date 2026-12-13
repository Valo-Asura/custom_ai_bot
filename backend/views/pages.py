from pathlib import Path

from fastapi import Request
from starlette.responses import JSONResponse
from starlette.templating import Jinja2Templates

from backend.runtime import settings
from backend.sessions import get_current_user

templates = Jinja2Templates(directory=Path(__file__).with_name('templates'))


def render_react_page(request: Request, page: str, title: str, **props: object):
    user = get_current_user(request)
    bootstrap = {
        'page': page,
        'props': props,
        'currentUser': {'role': user['role']} if user else None,
        'flashes': request.session.pop('_flashes', []),
        'title': title,
    }
    headers = {'Cache-Control': 'private, no-store', 'Vary': 'X-Page-Data'}
    if request.method == 'GET' and request.headers.get('X-Page-Data') == '1':
        return JSONResponse(bootstrap, headers=headers)
    return templates.TemplateResponse(
        request=request,
        name='react_page.html',
        headers=headers,
        context={'bootstrap': bootstrap, 'is_vercel': settings()['IS_VERCEL']},
    )
