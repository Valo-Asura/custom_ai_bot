export async function loadPage(url, signal) {
  const response = await fetch(url, {
    signal,
    headers: { 'X-Page-Data': '1' },
    cache: 'no-store',
    redirect: 'error',
  });
  if (!response.ok || response.redirected) throw new Error('Use browser navigation');
  return response.json();
}
