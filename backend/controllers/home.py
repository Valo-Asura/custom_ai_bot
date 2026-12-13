from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse

from backend.controllers.http import redirect
from backend.database.connection import database_health
from backend.features.documents.monitoring import worker_health
from backend.models.vectors import pinecone_health
from backend.sessions import get_current_user

router = APIRouter()


@router.get('/')
def home(request: Request):
    return redirect('/dashboard' if get_current_user(request) else '/login')


@router.get('/healthz')
def healthz(deep: str = '0'):
    database = database_health(check_remote=deep == '1')
    index = pinecone_health(check_remote=deep == '1')
    try:
        worker = worker_health() if database['status'] == 'ok' else {'status': 'unknown'}
    except Exception:
        # An unavailable monitor must never turn the liveness probe into a server error.
        worker = {'status': 'unknown', 'message': 'Worker status unavailable'}
    healthy = (
        database['status'] == 'ok'
        and index['status'] == 'ok'
        and worker['status'] in ('ok', 'disabled')
    )
    return {
        'status': 'ok' if healthy else 'degraded',
        'database': database,
        'pinecone': index,
        'worker': worker,
    }


@router.get('/readyz')
def readiness():
    report = healthz('1')
    return JSONResponse(
        {'status': report['status']}, status_code=200 if report['status'] == 'ok' else 503
    )
