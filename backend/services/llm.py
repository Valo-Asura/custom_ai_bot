from __future__ import annotations

import logging

import requests

from backend.config import clean_api_key
from backend.runtime import settings


def _timeout(*, local: bool = False) -> tuple[float, float]:
    read_timeout = (
        settings()['LOCAL_HTTP_READ_TIMEOUT_SECONDS']
        if local
        else settings()['HTTP_READ_TIMEOUT_SECONDS']
    )
    return (settings()['HTTP_CONNECT_TIMEOUT_SECONDS'], read_timeout)


def _extract_error_detail(response: requests.Response) -> str:
    try:
        err_data = response.json()
        if isinstance(err_data, dict):
            error_obj = err_data.get('error')
            if isinstance(error_obj, dict):
                return str(error_obj.get('message') or error_obj.get('detail') or '')
            if isinstance(error_obj, str):
                return error_obj
            if 'message' in err_data:
                return str(err_data['message'])
    except Exception:
        pass
    text = (response.text or '').strip()
    return text[:200] if text else ''


GROQ_DEPRECATED_MODEL_MAP = {
    'llama-3.3-70b-versatile': 'openai/gpt-oss-120b',
    'llama-3.1-8b-instant': 'openai/gpt-oss-20b',
    'gemma2-9b-it': 'openai/gpt-oss-20b',
    'llama3-8b-8192': 'openai/gpt-oss-20b',
    'llama3-70b-8192': 'openai/gpt-oss-120b',
}


def _resolve_key_for_provider(resolved_api_key: str, env_var_name: str) -> str:
    # Do not use server .env fallback key in production (Vercel)
    if settings().get('IS_VERCEL'):
        return resolved_api_key
    return resolved_api_key or clean_api_key(settings().get(env_var_name))


def _openai_compatible_chat(
    base_url: str,
    api_key: str,
    model: str,
    system_prompt: str,
    user_prompt: str,
    extra_headers: dict[str, str] | None = None,
    provider_name: str = 'Provider',
) -> str:
    cleaned_key = clean_api_key(api_key)
    if not cleaned_key:
        raise ValueError(
            f'API key is required for {provider_name}. Please enter your API key under Settings > Providers.'
        )

    headers = {
        'Authorization': f'Bearer {cleaned_key}',
        'Content-Type': 'application/json',
    }
    if extra_headers:
        headers.update(extra_headers)

    try:
        response = requests.post(
            f'{base_url}/chat/completions',
            headers=headers,
            json={
                'model': model,
                'messages': [
                    {'role': 'system', 'content': system_prompt},
                    {'role': 'user', 'content': user_prompt},
                ],
                'temperature': 0.2,
                'max_tokens': settings()['CHAT_MAX_TOKENS'],
            },
            timeout=_timeout(),
        )
    except requests.exceptions.RequestException as exc:
        raise ValueError(f'{provider_name} network request failed.') from exc

    if not response.ok:
        detail = _extract_error_detail(response)
        detail_msg = f': {detail}' if detail else ''

        if response.status_code == 401:
            raise ValueError(
                f'{provider_name} API authentication failed (401 Unauthorized){detail_msg}. '
                'Please verify that your API key saved in Settings > Providers is valid and active.'
            )
        if response.status_code == 403:
            raise ValueError(f'{provider_name} access forbidden (403 Forbidden){detail_msg}.')
        if response.status_code == 404:
            raise ValueError(
                f'{provider_name} model "{model}" was not found (404 Not Found){detail_msg}. '
                'Please select an active model in Settings > Providers.'
            )
        if response.status_code == 429:
            raise ValueError(f'{provider_name} rate limit or quota exceeded (429){detail_msg}.')
        raise ValueError(
            f'{provider_name} returned error status {response.status_code}{detail_msg}'
        )

    try:
        data = response.json()
        return data['choices'][0]['message']['content'].strip()
    except (KeyError, IndexError, TypeError) as exc:
        raise ValueError(f'Unexpected response structure from {provider_name}: {exc}') from exc


def _gemini_chat(model: str, api_key: str, system_prompt: str, user_prompt: str) -> str:
    cleaned_key = clean_api_key(api_key)
    if not cleaned_key:
        raise ValueError(
            'Google API key is required for Gemini chat. Please enter your API key under Settings > Providers.'
        )

    endpoint = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent'
    payload = {
        'system_instruction': {'parts': [{'text': system_prompt}]},
        'contents': [{'parts': [{'text': user_prompt}]}],
        'generationConfig': {
            'temperature': 0.2,
            'maxOutputTokens': settings()['CHAT_MAX_TOKENS'],
        },
    }
    try:
        response = requests.post(
            endpoint,
            headers={'x-goog-api-key': cleaned_key},
            json=payload,
            timeout=_timeout(),
            allow_redirects=False,
        )
    except requests.exceptions.RequestException as exc:
        raise ValueError('Gemini network request failed.') from exc

    if not response.ok:
        detail = _extract_error_detail(response)
        detail_msg = f': {detail}' if detail else ''
        if response.status_code in {400, 401, 403}:
            raise ValueError(
                f'Gemini authentication/request error ({response.status_code}){detail_msg}.'
            )
        if response.status_code == 404:
            raise ValueError(f'Gemini model "{model}" was not found (404 Not Found){detail_msg}.')
        if response.status_code == 429:
            raise ValueError(f'Gemini rate limit exceeded (429){detail_msg}.')
        raise ValueError(f'Gemini API error ({response.status_code}){detail_msg}')

    data = response.json()
    candidates = data.get('candidates', [])
    if not candidates:
        raise ValueError('Gemini returned no candidates.')
    parts = candidates[0].get('content', {}).get('parts', [])
    return ''.join(part.get('text', '') for part in parts).strip()


def _huggingface_chat(model: str, api_key: str, system_prompt: str, user_prompt: str) -> str:
    from huggingface_hub import InferenceClient

    cleaned_key = clean_api_key(api_key)
    if not cleaned_key:
        raise ValueError(
            'Hugging Face API key is required for hosted chat inference. Please enter your API key under Settings > Providers.'
        )
    try:
        client = InferenceClient(api_key=cleaned_key)
        response = client.chat_completion(
            model=model,
            messages=[
                {'role': 'system', 'content': system_prompt},
                {'role': 'user', 'content': user_prompt},
            ],
            max_tokens=800,
        )
        choice = response.choices[0]
        message = getattr(choice, 'message', None)
        if message is not None:
            content = getattr(message, 'content', None)
            if isinstance(content, str):
                return content.strip()
        if isinstance(choice, dict):
            return str(choice.get('message', {}).get('content', '')).strip()
        raise ValueError('Hugging Face returned an unexpected response format.')
    except Exception as exc:
        raise ValueError(f'Hugging Face chat error: {exc}') from exc


def _ollama_chat(model: str, system_prompt: str, user_prompt: str) -> str:
    if settings().get('IS_VERCEL'):
        raise ValueError(
            'Ollama runs locally and cannot be reached from Vercel. Choose Groq, Gemini, OpenRouter, or Hugging Face for deployed chat.'
        )
    try:
        response = requests.post(
            f'{settings()["OLLAMA_BASE_URL"]}/api/chat',
            json={
                'model': model,
                'stream': False,
                'messages': [
                    {'role': 'system', 'content': system_prompt},
                    {'role': 'user', 'content': user_prompt},
                ],
                'options': {'num_predict': settings()['CHAT_MAX_TOKENS']},
            },
            timeout=_timeout(local=True),
        )
        response.raise_for_status()
    except requests.exceptions.RequestException as exc:
        raise ValueError(
            f'Ollama connection failed: {exc}. Is Ollama running on {settings()["OLLAMA_BASE_URL"]}?'
        ) from exc

    data = response.json()
    message = data.get('message', {})
    return str(message.get('content', '')).strip()


def generate_response(
    provider: str,
    model: str,
    api_key: str | None,
    system_prompt: str,
    user_prompt: str,
) -> str:
    provider_name = (provider or '').strip().lower()
    resolved_api_key = clean_api_key(api_key)

    if provider_name == 'groq':
        final_key = _resolve_key_for_provider(resolved_api_key, 'GROQ_API_KEY')
        active_model = GROQ_DEPRECATED_MODEL_MAP.get(model, model)
        return _openai_compatible_chat(
            'https://api.groq.com/openai/v1',
            final_key,
            active_model,
            system_prompt,
            user_prompt,
            provider_name='Groq',
        )
    if provider_name == 'openrouter':
        final_key = _resolve_key_for_provider(resolved_api_key, 'OPENROUTER_API_KEY')
        return _openai_compatible_chat(
            'https://openrouter.ai/api/v1',
            final_key,
            model,
            system_prompt,
            user_prompt,
            {'HTTP-Referer': 'https://vercel.com', 'X-Title': 'Personal AI Bot Builder'},
            provider_name='OpenRouter',
        )
    if provider_name in {'gemini', 'google', 'google-gemini'}:
        final_key = _resolve_key_for_provider(resolved_api_key, 'GEMINI_API_KEY') or (
            '' if settings().get('IS_VERCEL') else clean_api_key(settings().get('GOOGLE_API_KEY'))
        )
        return _gemini_chat(model, final_key, system_prompt, user_prompt)
    if provider_name in {'huggingface', 'hf'}:
        final_key = _resolve_key_for_provider(resolved_api_key, 'HUGGINGFACE_API_KEY')
        return _huggingface_chat(model, final_key, system_prompt, user_prompt)
    if provider_name == 'ollama':
        return _ollama_chat(model, system_prompt, user_prompt)

    raise ValueError(f'Unsupported chat provider: {provider}')


def test_chat_connection(
    provider: str,
    model: str,
    api_key: str | None = None,
) -> tuple[bool, str]:
    try:
        reply = generate_response(
            provider=provider,
            model=model,
            api_key=api_key,
            system_prompt="You are a system tester. Respond with 'Connected successfully' only.",
            user_prompt='Ping',
        )
        return True, f'Success! {provider.title()} answered: {reply[:80]}'
    except Exception as exc:
        return False, str(exc)


def stream_response(provider, model, api_key, system_prompt, user_prompt):
    """Yield text deltas and finish with the provider's numeric usage counters."""
    import json
    from time import monotonic

    if provider not in ('groq', 'openrouter'):
        yield generate_response(provider, model, api_key, system_prompt, user_prompt), {}
        return
    is_groq = provider == 'groq'
    key = _resolve_key_for_provider(
        clean_api_key(api_key), 'GROQ_API_KEY' if is_groq else 'OPENROUTER_API_KEY'
    )
    if not key:
        raise ValueError('Set the chat API key under Settings > Providers.')
    base = 'https://api.groq.com/openai/v1' if is_groq else 'https://openrouter.ai/api/v1'
    model = GROQ_DEPRECATED_MODEL_MAP.get(model, model) if is_groq else model
    payload = {
        'model': model,
        'stream': True,
        'temperature': 0.2,
        'max_tokens': settings()['CHAT_MAX_TOKENS'],
        'messages': [
            {'role': 'system', 'content': system_prompt},
            {'role': 'user', 'content': user_prompt},
        ],
    }
    if not is_groq:
        payload['stream_options'] = {'include_usage': True}
    deadline = monotonic() + 50
    usage = {}
    with requests.post(
        f'{base}/chat/completions',
        headers={'Authorization': f'Bearer {key}'},
        json=payload,
        timeout=_timeout(),
        stream=True,
        allow_redirects=False,
    ) as response:
        if response.status_code != 200:
            logging.getLogger(__name__).warning(
                'chat_provider_error provider=%s status=%s', provider, response.status_code
            )
            if response.status_code == 429:
                raise ValueError('Chat provider rate limit reached. Try again shortly.')
            raise ValueError('Chat provider rejected the request. Check your provider settings.')
        for line in response.iter_lines(chunk_size=1):
            if monotonic() >= deadline:
                raise TimeoutError('Chat response exceeded its time limit.')
            if not line.startswith(b'data:'):
                continue
            item = line[5:].strip()
            if item == b'[DONE]':
                yield '', usage
                return
            record = json.loads(item)
            choices = record.get('choices') or []
            if record.get('error') or (choices and choices[0].get('finish_reason') == 'error'):
                raise ValueError('Chat provider interrupted the response.')
            reported = record.get('usage') or (record.get('x_groq') or {}).get('usage') or {}
            if isinstance(reported, dict):
                usage.update(
                    {
                        k: reported[k]
                        for k in ('prompt_tokens', 'completion_tokens', 'cost')
                        if type(reported.get(k)) in (int, float)
                    }
                )
            delta = (choices[0].get('delta') or {}).get('content') if choices else None
            if isinstance(delta, str) and delta:
                yield delta, {}
    raise ValueError('Chat stream ended before completion.')
