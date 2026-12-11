from __future__ import annotations

import logging
import re
from time import time
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request
from starlette.datastructures import FormData, UploadFile
from starlette.responses import JSONResponse

from controllers.view_helpers import form_fields, json_object
from database import ingestion_store as store
from runtime import settings
from services.auth_service import get_current_user
from services.ingestion_processing import read_upload
from services.ingestion_protocol import equal_secret, lease_token, public_job, receipt, valid_receipt, webhook_payload
from services.provider_service import get_provider_config
from services.user_service import get_user_by_id


def same_origin(request: Request):
    origin = request.headers.get('origin')
    site = request.headers.get('sec-fetch-site')
    if site == 'same-origin':
        return True
    return site != 'cross-site' and (origin is None or origin == str(request.base_url).rstrip('/'))


def allow_mutation(user_id):
    return store.allow_mutation(user_id, settings()['INGESTION_MUTATIONS_PER_MINUTE'])


def user_access(request: Request) -> int:
    if not settings()['N8N_ENABLED']:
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


def service_access(request: Request):
    if not settings()['N8N_ENABLED'] or settings()['N8N_TRANSPORT'] != 'callback':
        raise HTTPException(404, 'Document jobs are unavailable.')
    if not equal_secret(request.headers.get('X-Ingestion-Key'), settings()['N8N_INTERNAL_SECRET']):
        raise HTTPException(401, 'Invalid service credentials.')


async def service_payload(data: dict | None = Depends(json_object)) -> dict:
    if data is None:
        raise HTTPException(400, 'Expected a JSON object.')
    return data


api = APIRouter(prefix='/api/documents')
internal = APIRouter(prefix='/api/internal/ingestion', dependencies=[Depends(service_access)], include_in_schema=False)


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


def canonical_uuid(value):
    try:
        return isinstance(value, str) and str(UUID(value)) == value
    except ValueError:
        return False


def valid_execution(value):
    return isinstance(value, str) and bool(re.fullmatch(r'[A-Za-z0-9_-]{1,96}', value))


@internal.post('/claim')
def claim(data: dict = Depends(service_payload)):
    if (type(data.get('schema_version')) is not int or data['schema_version'] != 1
            or not valid_execution(data.get('execution_id'))
            or any(not canonical_uuid(data.get(k)) for k in ('job_id', 'request_id'))
            or any(type(data.get(k)) is not int or data[k] <= 0 for k in ('document_id', 'user_id', 'bot_id'))):
        raise HTTPException(400, 'Invalid ingestion envelope.')
    job = store.get_job(data['job_id'])
    if (not job or any(data[k] != v for k, v in webhook_payload(job).items())
            or not get_user_by_id(job['user_id'])):
        raise HTTPException(404, 'Ingestion envelope does not match a stored job.')
    claimed = store.claim(job['job_id'], data['execution_id'], settings()['INGESTION_LEASE_SECONDS'],
                          request_id=data['request_id'])
    if not claimed:
        return dict(claimed=False, job_id=job['job_id'])
    return dict(claimed=True, job_id=job['job_id'], lease_token=lease_token(claimed))


def authorized_attempt(job_id, token):
    job = store.get_job(job_id) if canonical_uuid(job_id) else None
    if job and job.get('execution_id') and equal_secret(token, lease_token(job)):
        return job
    return None


@internal.post('/process', status_code=202)
def process(data: dict = Depends(service_payload)):
    job = authorized_attempt(data.get('job_id'), data.get('lease_token'))
    if not job:
        raise HTTPException(403, 'Invalid attempt.')
    if not store.request_processing(job['job_id'], job['execution_id']):
        raise HTTPException(409, 'Attempt has closed.')
    return dict(accepted=True)


@internal.get('/jobs/{job_id:uuid}')
def status(job_id: UUID, request: Request):
    job = authorized_attempt(str(job_id), request.headers.get('X-Ingestion-Lease'))
    if not job:
        return dict(state='closed')
    if job['phase'] in ('CLAIMED', 'RUNNING', 'RESULT') and job['lease_until'] <= time():
        return dict(state='closed')
    if job['phase'] == 'RESULT':
        return dict(state='result', callback=receipt(job))
    return dict(state='running' if job['phase'] in ('CLAIMED', 'SCHEDULED', 'RUNNING') else 'closed')


@internal.post('/callback')
def callback(data: dict = Depends(service_payload)):
    job = authorized_attempt(data.get('job_id'), data.get('lease_token'))
    if not job or not valid_receipt(job, data):
        raise HTTPException(403, 'Invalid or expired result signature.')
    if not store.callback(job['job_id'], job['execution_id'], data['outcome']):
        raise HTTPException(409, 'Attempt has already closed or result does not match.')
    return dict(accepted=True)


@internal.post('/workflow-error')
def workflow_error(data: dict = Depends(service_payload)):
    execution = data.get('execution_id')
    if not valid_execution(execution):
        raise HTTPException(400, 'Invalid execution identifier.')
    logging.getLogger('rag').warning('ingestion_workflow_failed execution_id=%s', execution)
    return dict(recorded=True)
