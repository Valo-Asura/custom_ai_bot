from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from starlette.datastructures import FormData, UploadFile

from backend.controllers.http import allow_mutation, form_fields, redirect, same_origin
from backend.features.documents import jobs as job_store
from backend.features.documents.indexing import enqueue_upload
from backend.features.documents.repository import get_document_by_id, list_user_documents
from backend.features.documents.service import (
    clear_documents,
    delete_document_assets,
    ingest_document,
)
from backend.models.providers import get_provider_config
from backend.models.vectors import model_namespace
from backend.runtime import settings
from backend.sessions import flash, require_user
from backend.views.pages import render_react_page
from backend.views.presenters import public_document, public_job

router = APIRouter()


@router.get('/upload')
@router.post('/upload')
def upload(
    request: Request,
    current_user: dict = Depends(require_user),
    form: FormData = Depends(form_fields),
):
    user_id = int(current_user['id'])

    if request.method == 'POST':
        if settings()['BACKGROUND_INGESTION']:
            if not same_origin(request) or not allow_mutation(user_id):
                flash(
                    request,
                    'Upload could not be accepted. Try again from this page in one minute.',
                    'error',
                )
                return redirect('/upload')
            try:
                _, created = enqueue_upload(user_id, form.get('document'))
                flash(
                    request,
                    'Document queued.'
                    if created
                    else 'This document is already in your knowledge base.',
                    'success',
                )
            except ValueError as exc:
                flash(request, str(exc), 'error')
            return redirect('/upload')

        uploaded_file = form.get('document')
        if not isinstance(uploaded_file, UploadFile):
            flash(request, 'Please choose a file.', 'error')
            return redirect('/upload')

        try:
            ingest_document(user_id, uploaded_file, get_provider_config(user_id))
            flash(request, 'Document uploaded and indexed successfully.', 'success')
        except ValueError as exc:
            flash(request, f'Upload failed: {exc}', 'error')
        except Exception:
            flash(request, 'Upload failed. Check your provider settings and try again.', 'error')
        return redirect('/upload')

    config = get_provider_config(user_id)
    namespace = model_namespace(user_id, config['embedding_provider'], config['embedding_model'])
    return render_react_page(
        request,
        'upload',
        'Upload | RAG Bot Builder',
        asyncEnabled=settings()['BACKGROUND_INGESTION'],
        maxSizeMb=settings()['MAX_CONTENT_LENGTH_MB'],
        jobs=[public_job(job, config) for job in job_store.list_jobs(user_id)]
        if settings()['BACKGROUND_INGESTION']
        else [],
        documents=[
            dict(
                public_document(document),
                needs_reindex=document['pinecone_namespace'] not in (namespace, f'user_{user_id}'),
            )
            for document in list_user_documents(user_id)
        ],
    )


@router.post('/upload/documents/{document_id:int}/delete')
def upload_delete_document(
    document_id: int, request: Request, current_user: dict = Depends(require_user)
):
    if settings()['BACKGROUND_INGESTION'] and not same_origin(request):
        return redirect('/upload')
    document = get_document_by_id(document_id)
    if not document or int(document['user_id']) != int(current_user['id']):
        flash(request, 'Document not found.', 'error')
        return redirect('/upload')
    try:
        delete_document_assets(document)
    except (ValueError, RuntimeError):
        flash(
            request,
            'Could not delete the document yet. Wait for active processing to finish and retry.',
            'error',
        )
        return redirect('/upload')
    flash(request, 'Document deleted.', 'success')
    return redirect('/upload')


@router.post('/upload/clear')
def upload_clear(request: Request, current_user: dict = Depends(require_user)):
    user_id = int(current_user['id'])
    if settings()['BACKGROUND_INGESTION'] and not same_origin(request):
        return redirect('/upload')
    try:
        clear_documents(user_id, remove_namespace=not settings()['BACKGROUND_INGESTION'])
    except (ValueError, RuntimeError):
        flash(
            request,
            'Some documents could not be cleared yet. Retry after processing finishes.',
            'error',
        )
        return redirect('/upload')
    flash(request, 'Knowledge base fully cleared.', 'success')
    return redirect('/upload')
