from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request
from starlette.datastructures import FormData, UploadFile
from starlette.responses import JSONResponse

from controllers.view_helpers import form_fields
from database import ingestion_store as store
from runtime import settings
from services.auth_service import get_current_user
from services.ingestion_processing import read_upload
from services.ingestion_protocol import public_job
from services.provider_service import get_provider_config


def same_origin(request: Request):
    origin = request.headers.get('origin')
    site = request.headers.get('sec-fetch-site')
    if site == 'same-origin':
        return True
    return site != 'cross-site' and (origin is None or origin == str(request.base_url).rstrip('/'))


def allow_mutation(user_id):
    return store.allow_mutation(user_id, settings()['INGESTION_MUTATIONS_PER_MINUTE'])


def user_access(request: Request) -> int:
    if not settings()['BACKGROUND_INGESTION']:
        raise HTTPException(404, 'Document jobs are unavailable.')
    user = get_current_user(request)
    if not user:
        raise HTTPException(401, 'Please sign in to manage documents.')
    user_id = int(user['id'])
    if request.method == 'POST':
        if not same_origin(request):
            raise HTTPException(403, 'This request must originate from this application.')
        if not allow_mutation(user_id):
            raise HTTPException(429, 'Too many requests. Try again in one minute.')
    return user_id


api = APIRouter(prefix='/api/documents')


def enqueue_upload(user_id: int, uploaded):
    if not isinstance(uploaded, UploadFile):
        raise ValueError('Choose a PDF, DOCX or TXT file.')
    filename, mime, content, _checksum = read_upload(uploaded)
    config = get_provider_config(user_id)
    return store.create_job(user_id, filename, filename.rsplit('.', 1)[1].lower(), mime, content,
                            config['embedding_provider'], config['embedding_model'])


@api.post('/upload')
def upload_job(user_id: int = Depends(user_access), form: FormData = Depends(form_fields)):
    files = form.getlist('document')
    if len(files) != 1:
        raise HTTPException(400, 'Send one file per request in the document field.')
    try:
        job, created = enqueue_upload(user_id, files[0])
    except store.DocumentLimit as exc:
        raise HTTPException(409, str(exc)) from None
    except ValueError as exc:
        raise HTTPException(400, str(exc)) from None
    return JSONResponse(dict(job=public_job(job), duplicate=not created), status_code=202 if created else 200)


@api.get('/jobs/{job_id:uuid}')
def get_job(job_id: UUID, user_id: int = Depends(user_access)):
    job = store.get_job(str(job_id), user_id)
    if not job:
        raise HTTPException(404, 'Document job not found.')
    return {'job': public_job(job)}


@api.post('/jobs/{job_id:uuid}/retry', status_code=202)
def retry(job_id: UUID, user_id: int = Depends(user_access)):
    if not store.get_job(str(job_id), user_id):
        raise HTTPException(404, 'Document job not found.')
    job = store.retry_job(str(job_id), user_id)
    if not job:
        raise HTTPException(409, 'This job cannot be retried now.')
    return {'job': public_job(job)}
