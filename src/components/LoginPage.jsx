import { useState } from 'react';
import { MapPin, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { signIn } = useApp();
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  let error = null;
  if (touched) {
    if (!email.trim()) error = 'Enter your email address.';
    else if (!isValid) error = "That doesn't look like a valid email.";
  }

  const handleLogin = () => {
    setTouched(true);
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      signIn('Campus Admin', email.trim());
    }, 900);
  };

  const handleGoogle = () => {
    setGoogleLoading(true);
    setTimeout(() => {
      signIn('Campus Admin', 'admin@campus.edu');
    }, 900);
  };

  return (
    <div id="login-page">
      <div className="login-box">
        <div className="login-card fade-up">
          <div className="login-logo">
            <div className="login-logo-icon">
              <MapPin size={22} strokeWidth={2.2} color="#0c0c0c" />
            </div>
            <div>
              <div className="login-wordmark">CampAuse</div>
              <div className="login-wordmark-sub">Admin Panel</div>
            </div>
          </div>

          <div className="restricted-badge">
            <Shield size={12} strokeWidth={2} style={{ color: 'var(--text-muted)' }} />
            <span
              style={{
                fontFamily: "'JetBrains Mono',monospace",
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              Restricted · Admins only
            </span>
          </div>

          <div className="login-title">Welcome back.</div>
          <p className="login-sub">
            Sign in to manage events, triage bugs and review campus feedback.
          </p>

          <div>
            <label className="login-label">Email address</label>
            <div className="login-input-wrap">
              <input
                type="email"
                autoComplete="email"
                placeholder="you@gmail.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched) setTouched(true);
                }}
                onBlur={() => setTouched(true)}
              />
            </div>
            <div className="email-error">{error || ''}</div>
          </div>

          <div className="login-divider">or</div>

          <button
            className="google-btn"
            onClick={handleGoogle}
            disabled={googleLoading}
          >
            {googleLoading ? (
              'Signing in…'
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 48 48">
                  <path
                    fill="#4285F4"
                    d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.2-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.3 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.3-.3-3.5z"
                  />
                  <path
                    fill="#34A853"
                    d="M6.3 14.7l6.6 4.8C14.7 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.3 29.1 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M24 43.5c5 0 9.6-1.8 13.1-4.8l-6-5.1c-2 1.5-4.5 2.4-7.1 2.4-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39 16.2 43.5 24 43.5z"
                  />
                  <path
                    fill="#EA4335"
                    d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.2 5.6l6 5.1c-.4.4 6.4-4.6 6.4-14.2 0-1.2-.1-2.3-.3-3.5z"
                  />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <button
            className="login-btn"
            onClick={handleLogin}
            style={{ marginTop: '10px' }}
            disabled={!isValid || loading}
          >
            {loading ? (
              <>
                <svg
                  className="spin"
                  style={{ width: '16px', height: '16px' }}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 12a9 9 0 11-9-9" />
                </svg>
                <span>Signing in…</span>
              </>
            ) : (
              'Sign in with email'
            )}
          </button>

          <p
            style={{
              textAlign: 'center',
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: '10px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--text-dim)',
              marginTop: '18px',
            }}
          >
            CampAuse · Admin Panel
          </p>
        </div>
      </div>
    </div>
  );
}
