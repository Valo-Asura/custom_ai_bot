from fastapi import Request
from starlette.responses import RedirectResponse

from backend.features.documents import jobs
from backend.runtime import settings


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


def same_origin(request: Request) -> bool:
    origin = request.headers.get('origin')
    site = request.headers.get('sec-fetch-site')
    if site == 'same-origin':
        return True
    return site != 'cross-site' and (origin is None or origin == str(request.base_url).rstrip('/'))


def allow_mutation(user_id: int) -> bool:
    return jobs.allow_mutation(user_id, settings()['INGESTION_MUTATIONS_PER_MINUTE'])
