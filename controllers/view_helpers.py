from fastapi import Request
from starlette.datastructures import FormData
from starlette.responses import JSONResponse, RedirectResponse
from starlette.templating import Jinja2Templates

from config import BASE_DIR
from runtime import settings
from services.auth_service import get_current_user

templates = Jinja2Templates(directory=BASE_DIR / 'templates')


def redirect(location: str) -> RedirectResponse:
    return RedirectResponse(location, status_code=302)


async def form_fields(request: Request):
    async with request.form(max_files=2, max_fields=10, max_part_size=64 * 1024) as form:
        yield form


def is_json(request: Request) -> bool:
    mime = request.headers.get('content-type', '').partition(';')[0].lower()
    return mime == 'application/json' or mime.endswith('+json')


async def json_object(request: Request) -> dict | None:
    try:
        data = await request.json()
    except (ValueError, UnicodeDecodeError):
        return None
    return data if isinstance(data, dict) else None


async def chat_payload(request: Request):
    if is_json(request):
        yield await json_object(request) or {}
    else:
        async with request.form(max_files=0, max_fields=10, max_part_size=64 * 1024) as form:
            yield form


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
        request=request, name='react_page.html', headers=headers,
        context={'bootstrap': bootstrap, 'is_vercel': settings()['IS_VERCEL']},
    )
