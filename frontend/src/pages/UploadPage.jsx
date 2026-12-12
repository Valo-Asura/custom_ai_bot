import React, { useEffect, useRef, useState } from 'react';
import LoadingWheel from '../components/LoadingWheel';

const stageNames = {
  QUEUED: 'Queued', EXTRACTING: 'Extracting text', CHUNKING: 'Chunking',
  EMBEDDING: 'Generating embeddings', INDEXING: 'Indexing', READY: 'Ready', FAILED: 'Failed',
};
const finished = (job) => job.status === 'READY' || job.status === 'FAILED';

function sendFile(file, onProgress, onRequest) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    onRequest(xhr);
    xhr.open('POST', '/api/documents/upload');
    xhr.responseType = 'json';
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round(100 * event.loaded / event.total));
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

export default function UploadPage({ documents = [], jobs = [], asyncEnabled = false, maxSizeMb = 5 }) {
  const [tracked, setTracked] = useState(() => Object.fromEntries(jobs.map(job => [job.job_id, job])));
  const [transfer, setTransfer] = useState(null);
  const [notice, setNotice] = useState('');
  const [errors, setErrors] = useState([]);
  const [pollError, setPollError] = useState('');
  const [retrying, setRetrying] = useState(null);
  const activeUpload = useRef(null);
  const pending = Object.values(tracked).filter(job => !finished(job)).map(job => job.job_id).sort().join(',');
  useEffect(() => () => activeUpload.current?.abort(), []);
  useEffect(() => {
    if (!pending) return;
    let timer;
    const controller = new AbortController();
    const poll = async () => {
      let delay = 2000;
      try {
        for (const id of pending.split(',')) {
          const response = await fetch('/api/documents/jobs/' + id, { signal: controller.signal });
          if (response.status === 404) {
            setTracked(prev => Object.fromEntries(Object.entries(prev).filter(([key]) => key !== id)));
            continue;
          }
          if (!response.ok) throw new Error(response.status === 401 ? 'Session expired. Sign in to see updates.' : 'Status updates interrupted. Reconnecting…');
          const { job } = await response.json();
          if (controller.signal.aborted) return;
          setTracked(prev => prev[id]?.updated_at > job.updated_at ? prev : { ...prev, [id]: job });
          if (job.status === 'READY') setNotice(job.filename + ' is ready to use in chat.');
        }
        setPollError('');
      } catch (error) {
        if (controller.signal.aborted) return;
        setPollError(error.message);
        delay = 6000;
      }
      if (!controller.signal.aborted) timer = setTimeout(poll, delay);
    };
    timer = setTimeout(poll, 500);
    return () => { controller.abort(); clearTimeout(timer); };
  }, [pending]);

  async function upload(event) {
    if (!asyncEnabled) { setTransfer({ name: 'Indexing document' }); return; }
    event.preventDefault();
    const form = event.currentTarget;
    const files = Array.from(form.elements.document.files);
    setNotice(''); setErrors([]);
    for (const file of files) {
      if (!form.isConnected) break;
      if (file.size > maxSizeMb * 1024 * 1024) {
        setErrors(prev => [...prev, file.name + ' exceeds the file size limit.']);
        continue;
      }
      setTransfer({ name: file.name, percent: null });
      try {
        const result = await sendFile(file, percent => setTransfer({ name: file.name, percent }), xhr => { activeUpload.current = xhr; });
        const job = result.job;
        setTracked(prev => ({ ...prev, [job.job_id]: job }));
        if (result.duplicate) setNotice(file.name + ' is already in your knowledge base.');
      } catch (error) { setErrors(prev => [...prev, file.name + ' — ' + error.message]); }
    }
    form.reset(); setTransfer(null); activeUpload.current = null;
  }

  async function retry(job) {
    setRetrying(job.job_id); setErrors([]);
    try {
      const response = await fetch('/api/documents/jobs/' + job.job_id + '/retry', { method: 'POST' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Retry failed.');
      setTracked(prev => ({ ...prev, [job.job_id]: data.job }));
      setNotice(job.filename + ' queued for another attempt.');
    } catch (error) { setErrors([error.message]); }
    finally { setRetrying(null); }
  }

  const knownJobs = new Set(jobs.map(job => job.document_id));
  const byDocument = new Map(documents.filter(doc => !knownJobs.has(doc.id)).map(doc => [doc.id, doc]));
  for (const job of Object.values(tracked)) byDocument.set(job.document_id, {
    id: job.document_id, original_filename: job.filename, file_type: job.file_type, chunk_count: job.chunk_count, job,
  });
  return (
    <>
      <section className="page-header section-row">
        <div><h1>Knowledge Base</h1><p className="muted">Upload PDF, TXT, or DOCX files for your bot.</p><p className="limit-warning inline-limit">Account limit: <strong>2 documents · {maxSizeMb} MB per file.</strong></p></div>
        <form action="/upload/clear" method="post" onSubmit={event => { if (!window.confirm('Clear the entire knowledge base?')) event.preventDefault(); }}><button className="danger-button">Clear Knowledge Base</button></form>
      </section>
      <div className="grid two-col upload-grid" style={{ alignItems: 'start' }}>
        <section className="card">
          <h2 className="heading-spaced">Upload Document{asyncEnabled ? 's' : ''}</h2>
          <form method="post" action="/upload" encType="multipart/form-data" className="stack-form" onSubmit={upload}>
            <label>Document{asyncEnabled ? 's' : ''}<input type="file" name="document" accept=".pdf,.txt,.docx" multiple={asyncEnabled} required /></label>
            <button disabled={Boolean(transfer)}>{transfer && <LoadingWheel />}{transfer ? (asyncEnabled ? 'Uploading…' : 'Indexing…') : 'Upload and Index →'}</button>
          </form>
          {asyncEnabled && transfer && <p role="status">Uploading {transfer.name} {transfer.percent != null && transfer.percent + '%'}</p>}
          <div aria-live="polite">{notice && <p>{notice}</p>}{pollError && <p>{pollError}</p>}</div>
          {errors.map((message, i) => <p role="alert" key={i}>{message}</p>)}
        </section>
        <section className="card">
          <h2 className="heading-spaced">Uploaded Files</h2>
          {byDocument.size ? <div style={{ overflowX: 'auto' }}><table><thead><tr><th>Filename</th><th>{asyncEnabled ? 'Status' : 'Type'}</th><th>Chunks</th><th>Action</th></tr></thead>
            <tbody>{Array.from(byDocument.values()).map(doc => <tr key={doc.id}>
              <td style={{ overflowWrap: 'anywhere' }}>{doc.original_filename}</td>
              <td><span>{doc.job && !finished(doc.job) && <LoadingWheel />}{asyncEnabled ? stageNames[doc.job?.status || 'READY'] : doc.file_type}</span>
                {doc.job?.error_message && <p>{doc.job.error_message}</p>}</td>
              <td>{doc.chunk_count || '—'}</td><td>
                {doc.job?.status === 'FAILED' && doc.job.error_code !== 'deleting' && <button type="button" disabled={Boolean(retrying)} onClick={() => retry(doc.job)}>{retrying === doc.job.job_id ? <><LoadingWheel />Retrying…</> : 'Retry'}</button>}
                <form action={'/upload/documents/' + doc.id + '/delete'} method="post" className="inline-form" onSubmit={e => { if (!window.confirm('Delete this document?')) e.preventDefault(); }}>
                  <button className="danger-button small-danger-button">Delete</button>
                </form>
              </td></tr>)}</tbody></table></div> : <p className="muted">No documents uploaded yet.</p>}
        </section>
      </div>
    </>
  );
}
