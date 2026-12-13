from __future__ import annotations

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request
from starlette.datastructures import FormData
from starlette.responses import JSONResponse

from backend.controllers.http import allow_mutation, form_fields, same_origin
from backend.features.documents import jobs as store
from backend.features.documents.indexing import enqueue_upload
from backend.models.providers import get_provider_config
from backend.runtime import settings
from backend.sessions import get_current_user
from backend.views.presenters import public_job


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


router = APIRouter(prefix='/api/documents')


@router.post('/upload')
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
    return JSONResponse(
        dict(job=public_job(job), duplicate=not created), status_code=202 if created else 200
    )


@router.get('/jobs/{job_id:uuid}')
def get_job(job_id: UUID, user_id: int = Depends(user_access)):
    job = store.get_job(str(job_id), user_id)
    if not job:
        raise HTTPException(404, 'Document job not found.')
    return {'job': public_job(job, get_provider_config(user_id))}


@router.post('/jobs/{job_id:uuid}/retry', status_code=202)
def retry(job_id: UUID, user_id: int = Depends(user_access)):
    if not store.get_job(str(job_id), user_id):
        raise HTTPException(404, 'Document job not found.')
    job = store.retry_job(str(job_id), user_id)
    if not job:
        raise HTTPException(409, 'This job cannot be retried now.')
    return {'job': public_job(job, get_provider_config(user_id))}


@router.post('/jobs/{job_id:uuid}/reindex')
def reindex(job_id: UUID, user_id: int = Depends(user_access)):
    job = store.get_job(str(job_id), user_id)
    if not job:
        raise HTTPException(404, 'Document job not found.')
    config = get_provider_config(user_id)
    try:
        updated, created = store.select_model(
            job, config['embedding_provider'], config['embedding_model']
        )
    except ValueError as exc:
        raise HTTPException(409, str(exc)) from None
    return JSONResponse({'job': public_job(updated, config)}, status_code=202 if created else 200)
