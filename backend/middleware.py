from __future__ import annotations

from starlette.datastructures import Headers, MutableHeaders
from starlette.exceptions import HTTPException
from starlette.responses import JSONResponse

from backend.database.connection import database_scope


class RuntimeMiddleware:
    def __init__(self, app, config):
        self.app, self.config = app, config

    async def __call__(self, scope, receive, send):
        if scope['type'] != 'http':
            await self.app(scope, receive, send)
            return
        path = scope['path']
        limit = self.config['MAX_CONTENT_LENGTH']
        size = 0

        async def receive_limited():
            nonlocal size
            message = await receive()
            size += len(message.get('body', b''))
            if size > limit:
                raise HTTPException(413, 'File exceeds the upload size limit.')
            return message

        async def send_headers(message):
            if message['type'] == 'http.response.start':
                headers = MutableHeaders(scope=message)
                headers.setdefault('X-Content-Type-Options', 'nosniff')
                if path.startswith('/static/'):
                    headers['Cache-Control'] = 'public, max-age=31536000, immutable'
                elif path.startswith('/api/'):
                    headers['Cache-Control'] = 'no-store'
                    if message['status'] == 429:
                        headers['Retry-After'] = '60'
            await send(message)

        content_length = Headers(scope=scope).get('content-length', '0')
        if content_length.isdigit() and int(content_length) > limit:
            response = JSONResponse(
                {'error': 'File exceeds the upload size limit.'}, status_code=413
            )
            await response(scope, receive, send_headers)
            return
        with database_scope(self.config):
            await self.app(scope, receive_limited, send_headers)
