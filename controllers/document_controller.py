from __future__ import annotations

from fastapi import APIRouter, Depends, Request
from runtime import settings
from starlette.datastructures import FormData, UploadFile

from services.auth_service import flash, require_user
from services.document_service import delete_document_assets, get_document_by_id, ingest_document, list_user_documents
from services.pinecone_service import delete_namespace
from services.provider_service import get_provider_config
from controllers.view_helpers import form_fields, redirect, render_react_page
from controllers.ingestion_controller import allow_mutation, enqueue_upload, same_origin
from database import ingestion_store as job_store
from services.ingestion_protocol import public_job


router = APIRouter()


@router.get('/upload')
@router.post('/upload')
def upload(request: Request, current_user: dict = Depends(require_user), form: FormData = Depends(form_fields)):
    user_id = int(current_user['id'])

    if request.method == 'POST':
        if settings()['BACKGROUND_INGESTION']:
            if not same_origin(request) or not allow_mutation(user_id):
                flash(request, 'Upload could not be accepted. Try again from this page in one minute.', 'error')
                return redirect('/upload')
            try:
                _, created = enqueue_upload(user_id, form.get('document'))
                flash(request, 'Document queued.' if created else 'This document is already in your knowledge base.', 'success')
            except ValueError as exc:
                flash(request, str(exc), 'error')
            return redirect('/upload')

        user_docs = list_user_documents(user_id)
        if len(user_docs) >= 2:
            flash(request, 'Account limit reached: You can only upload a maximum of 2 documents.', 'error')
            return redirect('/upload')

        uploaded_file = form.get('document')
        if not isinstance(uploaded_file, UploadFile):
            flash(request, 'Please choose a file.', 'error')
            return redirect('/upload')

        try:
            ingest_document(user_id, uploaded_file, get_provider_config(user_id))
            flash(request, 'Document uploaded and indexed successfully.', 'success')
        except Exception as exc:
            flash(request, f'Upload failed: {exc}', 'error')
        return redirect('/upload')

    return render_react_page(
        request,
        'upload',
        'Upload | RAG Bot Builder',
        asyncEnabled=settings()['BACKGROUND_INGESTION'],
        maxSizeMb=settings()['MAX_CONTENT_LENGTH_MB'],
        jobs=[public_job(job) for job in job_store.list_jobs(user_id)] if settings()['BACKGROUND_INGESTION'] else [],
        documents=[
            {key: document[key] for key in ('id', 'original_filename', 'file_type', 'chunk_count')}
            for document in list_user_documents(user_id)
        ],
    )

@router.post('/upload/documents/{document_id:int}/delete')
def upload_delete_document(document_id: int, request: Request, current_user: dict = Depends(require_user)):
    if settings()['BACKGROUND_INGESTION'] and not same_origin(request):
        return redirect('/upload')
    document = get_document_by_id(document_id)
    if not document or int(document['user_id']) != int(current_user['id']):
        flash(request, 'Document not found.', 'error')
        return redirect('/upload')
    try:
        delete_document_assets(document)
    except (ValueError, RuntimeError):
        flash(request, 'Could not delete the document yet. Wait for active processing to finish and retry.', 'error')
        return redirect('/upload')
    flash(request, 'Document deleted.', 'success')
    return redirect('/upload')

@router.post('/upload/clear')
def upload_clear(request: Request, current_user: dict = Depends(require_user)):
    user_id = int(current_user['id'])
    if settings()['BACKGROUND_INGESTION'] and not same_origin(request):
        return redirect('/upload')
    try:
        for document in list_user_documents(user_id):
            delete_document_assets(document)
        if not settings()['BACKGROUND_INGESTION']:
            delete_namespace(user_id)
    except (ValueError, RuntimeError):
        flash(request, 'Some documents could not be cleared yet. Retry after processing finishes.', 'error')
        return redirect('/upload')
    flash(request, 'Knowledge base fully cleared.', 'success')
    return redirect('/upload')
