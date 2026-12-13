import React from 'react';

export default function LoginPage() {
  return (
    <section className="auth-shell">
      <div className="card narrow-card">
        <h1 className="auth-title">Welcome back.</h1>
        <p className="muted auth-subtitle">Sign in to your personal AI workspace.</p>
        <form method="post" action="/login" className="stack-form">
          <label>
            Email
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </label>
          <button type="submit">Login &rarr;</button>
        </form>
        <p className="inline-note auth-note">
          Need a test account? <a href="/signup">Create one</a>.
        </p>
      </div>
    </section>
  );
}
