from fastapi import APIRouter, Depends, Request
from starlette.datastructures import FormData

from backend.controllers.http import form_fields, redirect
from backend.services.auth import authenticate_user, register_user
from backend.sessions import flash, require_user, start_session_data
from backend.views.pages import render_react_page

router = APIRouter()


@router.get('/login')
@router.post('/login')
def login(request: Request, form: FormData = Depends(form_fields)):
    if request.method == 'POST':
        email = str(form.get('email', '')).strip().lower()
        password = str(form.get('password', ''))
        user = authenticate_user(email, password)
        if user is None:
            flash(request, 'Invalid credentials.', 'error')
        else:
            start_session_data(request.session, user)
            flash(request, 'Logged in successfully.', 'success')
            return redirect('/dashboard')
    return render_react_page(request, 'login', 'Login | RAG Bot Builder')


@router.get('/signup')
@router.post('/signup')
def signup(request: Request, form: FormData = Depends(form_fields)):
    if request.method == 'POST':
        email = str(form.get('email', '')).strip().lower()
        password = str(form.get('password', ''))
        confirm = str(form.get('confirm_password', ''))
        if not email or not password:
            flash(request, 'Email and password are required.', 'error')
        elif password != confirm:
            flash(request, 'Passwords do not match.', 'error')
        else:
            try:
                register_user(email, password)
            except ValueError as exc:
                flash(request, str(exc), 'error')
            else:
                flash(request, 'Signup complete. You can log in now.', 'success')
                return redirect('/login')
    return render_react_page(request, 'signup', 'Sign Up | RAG Bot Builder')


@router.get('/logout', dependencies=[Depends(require_user)])
def logout(request: Request):
    request.session.clear()
    return redirect('/login')
