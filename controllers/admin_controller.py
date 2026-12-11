from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter, Depends, Request
from runtime import settings

from database.db import database_health
from services.auth_service import flash, require_admin
from services.document_service import delete_document_assets, get_document_by_id, list_all_documents, list_user_documents
from services.pinecone_service import delete_namespace, pinecone_health
from services.provider_service import list_provider_overview
from services.user_service import count_users, delete_user, get_user_by_id, list_users
from controllers.view_helpers import redirect, render_react_page


router = APIRouter()


@router.get('/admin')
def admin(request: Request, _user: dict = Depends(require_admin)):
    upload_folder = settings()['UPLOAD_FOLDER']
    upload_path = upload_folder if isinstance(upload_folder, Path) else Path(upload_folder)
    health = {
        'sqlite': database_health(),
        'pinecone': pinecone_health(),
        'uploads': {
            'status': 'ok' if upload_path.exists() and upload_path.is_dir() else 'error',
            'message': 'Upload folder writable locally' if upload_path.exists() else 'Upload folder is missing',
        },
    }
    provider_overview = [
        {
            key: row[key]
            for key in (
                'email',
                'chat_provider',
                'chat_model',
                'embedding_provider',
                'embedding_model',
                'chat_api_key_masked',
                'embedding_api_key_masked',
            )
        }
        for row in list_provider_overview()
    ]
    admin_documents = [
        {
            key: document[key]
            for key in ('id', 'email', 'original_filename', 'file_type', 'pinecone_namespace', 'chunk_count')
        }
        for document in list_all_documents()
    ]
    return render_react_page(
        request,
        'admin',
        'Admin | Personal AI Bot Builder',
        users=list_users(),
        user_count=count_users(),
        documents=admin_documents,
        provider_overview=provider_overview,
        health=health,
    )

@router.post('/admin/users/{user_id:int}/delete')
def admin_delete_user(user_id: int, request: Request, _user: dict = Depends(require_admin)):
    user = get_user_by_id(user_id)
    if not user:
        flash(request, 'User not found.', 'error')
        return redirect('/admin')
    if user['role'] == 'admin':
        flash(request, 'Admin users cannot be deleted.', 'error')
        return redirect('/admin')

    try:
        for document in list_user_documents(user_id):
            delete_document_assets(document)
    except (ValueError, RuntimeError):
        flash(request, 'Document cleanup is pending. Retry deletion after processing finishes.', 'error')
        return redirect('/admin')
    delete_namespace(user_id)
    delete_user(user_id)
    flash(request, 'Test user deleted.', 'success')
    return redirect('/admin')

@router.post('/admin/documents/{document_id:int}/delete')
def admin_delete_document(document_id: int, request: Request, _user: dict = Depends(require_admin)):
    document = get_document_by_id(document_id)
    if not document:
        flash(request, 'Document not found.', 'error')
        return redirect('/admin')
    try:
        delete_document_assets(document)
    except (ValueError, RuntimeError):
        flash(request, 'Could not delete this document yet. Retry after processing finishes.', 'error')
        return redirect('/admin')
    flash(request, 'Uploaded file metadata deleted.', 'success')
    return redirect('/admin')
