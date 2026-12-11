from fastapi import APIRouter, Request

from controllers.view_helpers import redirect
from database.db import database_health
from services.auth_service import get_current_user
from services.pinecone_service import pinecone_health

router = APIRouter()


@router.get('/')
def home(request: Request):
    return redirect('/dashboard' if get_current_user(request) else '/login')


@router.get('/healthz')
def healthz(deep: str = '0'):
    return {
        'status': 'ok',
        'database': database_health(check_remote=deep == '1'),
        'pinecone': pinecone_health(check_remote=deep == '1'),
    }
