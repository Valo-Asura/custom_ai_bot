import React from 'react';

export default function AdminPage({
  users = [],
  user_count: userCount = 0,
  documents = [],
  provider_overview: providerOverview = [],
  health = {},
}) {
  return (
    <>
      <section className="page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="muted">Review users, uploads, provider selections, and basic app health.</p>
        </div>
      </section>
      <section className="grid three-col">
        <article className="card">
          <h2>User Count</h2>
          <p className="metric">{userCount}</p>
        </article>
        <article className="card">
          <h2>Database</h2>
          <p>{health.sqlite?.message}</p>
        </article>
        <article className="card">
          <h2>Vector index and uploads</h2>
          <p>{health.pinecone?.message}</p>
          <p>{health.uploads?.message}</p>
        </article>
        {health.worker && (
          <article className="card">
            <h2>Document worker</h2>
            <p>{health.worker.message}</p>
            {health.worker.status !== 'disabled' && (
              <p className="muted">
                Last check-in{' '}
                {health.worker.heartbeat_age_seconds == null
                  ? 'unavailable'
                  : health.worker.heartbeat_age_seconds + 's ago'}{' '}
                · Oldest wait {health.worker.oldest_queue_seconds}s · Recovered{' '}
                {health.worker.recovered} · Expired leases {health.worker.expired_leases}
              </p>
            )}
          </article>
        )}
      </section>
      <section className="card">
        <h2>Users</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Users">
          <table aria-label="Users">
            <thead>
              <tr>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Created</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.created_at}</td>
                  <td>
                    {user.role !== 'admin' ? (
                      <form
                        method="post"
                        onSubmit={(e) => {
                          if (
                            !window.confirm(
                              `Delete the account for ${user.email}, its chats, settings and documents? This cannot be undone.`,
                            )
                          )
                            e.preventDefault();
                        }}
                        action={`/admin/users/${user.id}/delete`}
                      >
                        <button type="submit" className="danger-button">
                          Delete account
                        </button>
                      </form>
                    ) : (
                      <span className="muted">Protected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card">
        <h2>Provider Overview</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Provider settings">
          <table aria-label="Provider settings">
            <thead>
              <tr>
                <th scope="col">User</th>
                <th scope="col">Chat</th>
                <th scope="col">Embedding</th>
                <th scope="col">Chat Key</th>
                <th scope="col">Embedding Key</th>
              </tr>
            </thead>
            <tbody>
              {providerOverview.map((row, index) => (
                <tr key={`${row.email}-${index}`}>
                  <td>{row.email}</td>
                  <td>
                    {row.chat_provider || 'Not set'} / {row.chat_model || 'Not set'}
                  </td>
                  <td>
                    {row.embedding_provider || 'Not set'} / {row.embedding_model || 'Not set'}
                  </td>
                  <td>{row.chat_api_key_masked}</td>
                  <td>{row.embedding_api_key_masked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card">
        <h2>Uploaded File Metadata</h2>
        {documents.length ? (
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Uploaded files">
            <table aria-label="Uploaded files">
              <thead>
                <tr>
                  <th scope="col">User</th>
                  <th scope="col">Filename</th>
                  <th scope="col">Type</th>
                  <th scope="col">Namespace</th>
                  <th scope="col">Chunks</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((document) => (
                  <tr key={document.id}>
                    <td>{document.email}</td>
                    <td>{document.original_filename}</td>
                    <td>{document.file_type}</td>
                    <td>{document.pinecone_namespace}</td>
                    <td>{document.chunk_count}</td>
                    <td>
                      <form
                        method="post"
                        onSubmit={(e) => {
                          if (
                            !window.confirm(
                              `Delete ${document.original_filename} and its indexed passages for ${document.email}? This cannot be undone.`,
                            )
                          )
                            e.preventDefault();
                        }}
                        action={`/admin/documents/${document.id}/delete`}
                      >
                        <button type="submit" className="danger-button">
                          Delete document
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="muted">No uploaded files yet.</p>
        )}
      </section>
    </>
  );
}
