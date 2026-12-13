export async function testProvider(settings) {
  const response = await fetch('/providers/test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  const data = await response.json();
  return { ok: response.ok && data.ok, message: data.message || 'Connection test failed.' };
}
