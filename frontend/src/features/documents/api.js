export function sendFile(file, onProgress, onRequest) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    onRequest(xhr);
    xhr.open('POST', '/api/documents/upload');
    xhr.responseType = 'json';
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((100 * event.loaded) / event.total));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300 && xhr.response?.job) resolve(xhr.response);
      else reject(new Error(xhr.response?.error || 'Could not upload this document.'));
    };
    xhr.onerror = () => reject(new Error('Connection lost. You can submit the same file again.'));
    xhr.onabort = () => reject(new Error('Upload cancelled.'));
    const form = new FormData();
    form.append('document', file);
    xhr.send(form);
  });
}

export async function fetchJob(id, signal) {
  const response = await fetch('/api/documents/jobs/' + id, { signal });
  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error(
      response.status === 401
        ? 'Session expired. Sign in to see updates.'
        : 'Status updates interrupted. Reconnecting…',
    );
  return (await response.json()).job;
}

export async function retryJob(id, reindex) {
  const response = await fetch('/api/documents/jobs/' + id + (reindex ? '/reindex' : '/retry'), {
    method: 'POST',
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Retry failed.');
  return data.job;
}
