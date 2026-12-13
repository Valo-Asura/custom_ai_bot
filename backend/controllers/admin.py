from __future__ import annotations

from pathlib import Path

from fastapi import APIRouter, Depends, Request

from backend.controllers.http import redirect
from backend.database.connection import database_health
from backend.features.documents.monitoring import worker_health
from backend.features.documents.repository import get_document_by_id, list_all_documents
from backend.features.documents.service import clear_documents, delete_document_assets
from backend.models.providers import list_provider_overview
from backend.models.users import count_users, delete_user, get_user_by_id, list_users
from backend.models.vectors import pinecone_health
from backend.runtime import settings
from backend.sessions import flash, require_admin
from backend.views.pages import render_react_page
from backend.views.presenters import admin_document, admin_provider

router = APIRouter()


@router.get('/admin')
def admin(request: Request, _user: dict = Depends(require_admin)):
    upload_path = Path(settings()['UPLOAD_FOLDER'])
    health = {
        'worker': worker_health(),
        'sqlite': database_health(),
        'pinecone': pinecone_health(),
        'uploads': {
            'status': 'ok' if upload_path.exists() and upload_path.is_dir() else 'error',
            'message': 'Upload folder writable locally'
            if upload_path.exists()
            else 'Upload folder is missing',
        },
    }
    return render_react_page(
        request,
        'admin',
        'Admin | Personal AI Bot Builder',
        users=list_users(),
        user_count=count_users(),
        documents=[admin_document(doc) for doc in list_all_documents()],
        provider_overview=[admin_provider(row) for row in list_provider_overview()],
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
        clear_documents(user_id, remove_namespace=True)
    except (ValueError, RuntimeError):
        flash(
            request,
            'Document cleanup is pending. Retry deletion after processing finishes.',
            'error',
        )
        return redirect('/admin')
    delete_user(user_id)
    flash(request, 'User and associated data deleted.', 'success')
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
        flash(
            request, 'Could not delete this document yet. Retry after processing finishes.', 'error'
        )
        return redirect('/admin')
    flash(request, 'Document and indexed passages deleted.', 'success')
    return redirect('/admin')
