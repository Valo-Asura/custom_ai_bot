async function readChatStream(response, onDelta) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) throw new Error('The chat response ended early.');
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();
      for (const line of lines) {
        const event = JSON.parse(line);
        if (event.error) throw new Error(event.error);
        if (event.done) return event.context_count;
        if (event.delta) onDelta(event.delta);
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export async function requestAnswer(message, { streamEnabled, signal, onDelta }) {
  const response = await fetch('/chat/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(streamEnabled ? { Accept: 'application/x-ndjson' } : {}),
    },
    body: JSON.stringify({ message }),
    signal,
  });
  if (response.ok && response.headers.get('content-type')?.startsWith('application/x-ndjson')) {
    const count = await readChatStream(response, onDelta);
    return { contextCount: count };
  }
  const payload = await response.json();
  if (!response.ok || !payload.ok) throw new Error(payload.error || 'Chat request failed.');
  return { answer: payload.answer, contextCount: payload.context_count };
}
