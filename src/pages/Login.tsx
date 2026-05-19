import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Login.css';

export const Login = () => {
  const { user, loading, error, login, clearError } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [touched, setTouched] = useState({ username: false, password: false });

  useEffect(() => { clearError(); }, []);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ username: true, password: true });
    if (username.trim() && password.trim()) login(username.trim(), password.trim());
  };

  const fillDemo = () => { setUsername('emilys'); setPassword('emilyspass'); };

  return (
    <div className="login-page">
      <div className="login-art">
        <div className="art-bg" />
        <div className="art-content">
          <div className="art-logo">◆ LUXE</div>
          <blockquote className="art-quote">
            "Quality is remembered long after the price is forgotten."
          </blockquote>
          <div className="art-decoration">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="art-circle" style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
        </div>
      </div>

      <div className="login-form-side">
        <div className="login-form-wrap">
          <Link to="/" className="back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Back to shop
          </Link>

          <div className="login-header">
            <h1>Welcome back</h1>
            <p>Sign in to continue to your account</p>
          </div>

          {error && (
            <div className="alert-error">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form" noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <input
                id="username" type="text"
                className={`form-input ${touched.username && !username ? 'error' : ''}`}
                placeholder="Enter username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                onBlur={() => setTouched(t => ({ ...t, username: true }))}
                autoComplete="username" autoFocus
              />
              {touched.username && !username && <span className="form-error">Username is required</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-wrap">
                <input
                  id="password" type={showPass ? 'text' : 'password'}
                  className={`form-input ${touched.password && !password ? 'error' : ''}`}
                  placeholder="Enter password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onBlur={() => setTouched(t => ({ ...t, password: true }))}
                  autoComplete="current-password"
                />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(v => !v)} aria-label={showPass ? 'Hide' : 'Show'}>
                  {showPass
                    ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
              {touched.password && !password && <span className="form-error">Password is required</span>}
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
              {loading ? <><span className="btn-spinner" />Signing in…</> : 'Sign In'}
            </button>
          </form>

          <div className="login-divider"><span>or try demo</span></div>

          <button className="demo-btn" onClick={fillDemo}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Fill demo credentials
          </button>

          <p className="login-hint">Demo: <code>emilys</code> / <code>emilyspass</code></p>
        </div>
      </div>
    </div>
  );
};
