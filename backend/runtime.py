"""Execution context shared by API requests and independent worker operations."""

from contextlib import contextmanager
from contextvars import ContextVar
from typing import Any

_settings: ContextVar[dict[str, Any]] = ContextVar('settings')
_state: ContextVar[dict[str, Any]] = ContextVar('operation_state')


def settings() -> dict[str, Any]:
    return _settings.get()


def operation_state() -> dict[str, Any]:
    return _state.get()


@contextmanager
def operation(config: dict[str, Any]):
    config_token = _settings.set(config)
    state_token = _state.set({})
    try:
        yield
    finally:
        _state.reset(state_token)
        _settings.reset(config_token)
