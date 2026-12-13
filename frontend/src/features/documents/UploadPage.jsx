import React, { useEffect, useRef, useState } from 'react';
import { fetchJob, retryJob, sendFile } from './api';
import LoadingWheel from '../../components/LoadingWheel';

const stageNames = {
  QUEUED: 'Queued',
  EXTRACTING: 'Extracting text',
  CHUNKING: 'Chunking',
  EMBEDDING: 'Generating embeddings',
  INDEXING: 'Indexing',
  READY: 'Ready',
  FAILED: 'Failed',
};
const finished = (job) => job.status === 'READY' || job.status === 'FAILED';

function documentStatus(doc) {
  if (!doc.job) {
    if (!doc.chunk_count) return 'Incomplete';
    return doc.needs_reindex ? 'Re-upload for new model' : 'Ready';
  }
  if (doc.job.delayed) return 'Delayed';
  if (doc.job.needs_reindex && finished(doc.job)) return 'Model changed';
  return stageNames[doc.job.status];
}

export default function UploadPage({
  documents = [],
  jobs = [],
  asyncEnabled = false,
  maxSizeMb = 5,
}) {
  const [tracked, setTracked] = useState(() =>
    Object.fromEntries(jobs.map((job) => [job.job_id, job])),
  );
  const [transfer, setTransfer] = useState(null);
  const [notice, setNotice] = useState('');
  const [errors, setErrors] = useState([]);
  const [pollError, setPollError] = useState('');
  const [retrying, setRetrying] = useState(null);
  const activeUpload = useRef(null);
  const pending = Object.values(tracked)
    .filter((job) => !finished(job) || job.cleanup_pending)
    .map((job) => job.job_id)
    .sort()
    .join(',');
  useEffect(() => () => activeUpload.current?.abort(), []);
  useEffect(() => {
    if (!pending) return;
    let timer;
    const controller = new AbortController();
    const poll = async () => {
      let delay = 2000;
      try {
        for (const id of pending.split(',')) {
          const job = await fetchJob(id, controller.signal);
          if (controller.signal.aborted) return;
          if (job === null) {
            setTracked((prev) =>
              Object.fromEntries(Object.entries(prev).filter(([key]) => key !== id)),
            );
            continue;
          }
          setTracked((prev) =>
            prev[id]?.updated_at > job.updated_at ? prev : { ...prev, [id]: job },
          );
          if (job.status === 'READY' && !job.needs_reindex)
            setNotice(job.filename + ' is ready to use in chat.');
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
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [pending]);

  async function upload(event) {
    if (!asyncEnabled) {
      if (event.currentTarget.elements.document.files[0]?.size > maxSizeMb * 1024 * 1024) {
        event.preventDefault();
        setErrors(['This file exceeds the size limit.']);
        return;
      }
      setTransfer({ name: 'Indexing document' });
      return;
    }
    event.preventDefault();
    const form = event.currentTarget;
    const files = Array.from(form.elements.document.files);
    setNotice('');
    setErrors([]);
    for (const file of files) {
      if (!form.isConnected) break;
      if (file.size > maxSizeMb * 1024 * 1024) {
        setErrors((prev) => [...prev, file.name + ' exceeds the file size limit.']);
        continue;
      }
      setTransfer({ name: file.name, percent: null });
      try {
        const result = await sendFile(
          file,
          (percent) => setTransfer({ name: file.name, percent }),
          (xhr) => {
            activeUpload.current = xhr;
          },
        );
        const job = result.job;
        setTracked((prev) => ({ ...prev, [job.job_id]: job }));
        if (result.duplicate) setNotice(file.name + ' is already in your knowledge base.');
      } catch (error) {
        setErrors((prev) => [...prev, file.name + ' — ' + error.message]);
      }
    }
    form.reset();
    setTransfer(null);
    activeUpload.current = null;
  }

  async function retry(job) {
    setRetrying(job.job_id);
    setErrors([]);
    try {
      const updatedJob = await retryJob(job.job_id, job.needs_reindex);
      setTracked((prev) => ({ ...prev, [job.job_id]: updatedJob }));
      setNotice(
        updatedJob.status === 'READY'
          ? job.filename + ' is ready.'
          : job.filename + ' queued for indexing.',
      );
    } catch (error) {
      setErrors([error.message]);
    } finally {
      setRetrying(null);
    }
  }

  const knownJobs = new Set(jobs.map((job) => job.document_id));
  const byDocument = new Map(
    documents.filter((doc) => !knownJobs.has(doc.id)).map((doc) => [doc.id, doc]),
  );
  for (const job of Object.values(tracked))
    byDocument.set(job.document_id, {
      id: job.document_id,
      original_filename: job.filename,
      file_type: job.file_type,
      chunk_count: job.chunk_count,
      job,
    });
  return (
    <>
      <section className="page-header section-row">
        <div>
          <h1>Knowledge Base</h1>
          <p className="muted">Upload PDF, TXT, or DOCX files for your bot.</p>
          <p className="limit-warning inline-limit">
            Account limit: <strong>2 documents · {maxSizeMb} MB per file.</strong>
          </p>
        </div>
        <form
          action="/upload/clear"
          method="post"
          onSubmit={(event) => {
            if (!window.confirm('Clear the entire knowledge base?')) event.preventDefault();
          }}
        >
          <button className="danger-button">Clear Knowledge Base</button>
        </form>
      </section>
      <div className="grid two-col upload-grid" style={{ alignItems: 'start' }}>
        <section className="card">
          <h2 className="heading-spaced">Upload Document{asyncEnabled ? 's' : ''}</h2>
          <form
            method="post"
            action="/upload"
            encType="multipart/form-data"
            className="stack-form"
            onSubmit={upload}
          >
            <label>
              Document{asyncEnabled ? 's' : ''}
              <input
                type="file"
                name="document"
                accept=".pdf,.txt,.docx"
                multiple={asyncEnabled}
                required
              />
            </label>
            <button disabled={Boolean(transfer)}>
              {transfer && <LoadingWheel />}
              {transfer ? (asyncEnabled ? 'Uploading…' : 'Indexing…') : 'Upload and Index →'}
            </button>
          </form>
          {asyncEnabled && transfer && (
            <p role="status">
              Uploading {transfer.name} {transfer.percent != null && transfer.percent + '%'}
            </p>
          )}
          <div aria-live="polite">
            {notice && <p>{notice}</p>}
            {pollError && <p>{pollError}</p>}
          </div>
          {errors.map((message, i) => (
            <p role="alert" key={i}>
              {message}
            </p>
          ))}
        </section>
        <section className="card">
          <h2 className="heading-spaced">Uploaded Files</h2>
          {byDocument.size ? (
            <div className="table-scroll" role="region" aria-label="Uploaded files" tabIndex={0}>
              <table aria-label="Document indexing status">
                <thead>
                  <tr>
                    <th scope="col">Filename</th>
                    <th scope="col">Status</th>
                    <th scope="col">Chunks</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from(byDocument.values()).map((doc) => (
                    <tr key={doc.id}>
                      <td style={{ overflowWrap: 'anywhere' }}>{doc.original_filename}</td>
                      <td>
                        <span>
                          {doc.job && !finished(doc.job) && <LoadingWheel />}
                          {documentStatus(doc)}
                        </span>
                        {doc.job?.delayed && (
                          <p role="status">
                            Processing is delayed. We’ll keep checking. You can return later without
                            uploading again.
                          </p>
                        )}
                        {doc.job?.cleanup_pending && (
                          <p role="status">Index cleanup pending. The worker will retry.</p>
                        )}
                        {!doc.job && !doc.chunk_count && <p>Retry Delete to clean up this file.</p>}
                        {doc.job?.error_message && <p>{doc.job.error_message}</p>}
                      </td>
                      <td>{doc.chunk_count || '—'}</td>
                      <td>
                        {doc.job &&
                          finished(doc.job) &&
                          !doc.job.cleanup_pending &&
                          (doc.job.needs_reindex || doc.job.status === 'FAILED') &&
                          doc.job.error_code !== 'deleting' && (
                            <button
                              type="button"
                              disabled={Boolean(retrying)}
                              onClick={() => retry(doc.job)}
                            >
                              {retrying === doc.job.job_id ? (
                                <>
                                  <LoadingWheel />
                                  Queuing…
                                </>
                              ) : doc.job.needs_reindex ? (
                                'Re-index'
                              ) : (
                                'Retry'
                              )}
                            </button>
                          )}
                        <form
                          action={'/upload/documents/' + doc.id + '/delete'}
                          method="post"
                          className="inline-form"
                          onSubmit={(e) => {
                            if (
                              !window.confirm(
                                `Delete ${doc.original_filename} and its indexed passages?`,
                              )
                            )
                              e.preventDefault();
                          }}
                        >
                          <button className="danger-button small-danger-button">Delete</button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="muted">No documents uploaded yet.</p>
          )}
        </section>
      </div>
    </>
  );
}
