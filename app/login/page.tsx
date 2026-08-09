'use client';

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  Sparkles,
  LogIn,
  UserPlus,
  ShieldCheck,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { ApiError } from '../../lib/api';
import { useAuth } from '../../lib/auth-context';

export default function LoginPage() {
  const { user, loading, login, register } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [interests, setInterests] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      router.replace('/notes');
    }
  }, [user, loading, router]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setBusy(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        const parsed = interests
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean);

        await register(name, email, password, parsed);
      }

      router.replace('/notes');
    } catch (caught) {
      const message =
        caught instanceof ApiError
          ? [
              caught.message,
              ...(caught.details ?? []).map(
                (d) => `${d.field}: ${d.message}`,
              ),
            ].join(' — ')
          : 'Something went wrong';

      setError(message);
    } finally {
      setBusy(false);
    }
  }

  const inputWrapperStyle: React.CSSProperties = {
    position: 'relative',
    marginTop: '0.25rem',
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.55rem 2.5rem',
    borderRadius: '0.5rem',
    border: '1px solid #d1d5db',
    fontSize: '0.875rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'all 0.2s',
    backgroundColor: '#ffffff',
    color: '#111827',
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#374151',
  };

  const iconStyle: React.CSSProperties = {
    position: 'absolute',
    left: '0.75rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#9ca3af',
    pointerEvents: 'none',
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(135deg, #eff6ff 0%, #f9fafb 50%, #eef2ff 100%)',
        padding: '1rem',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <main
        style={{
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#ffffff',
          borderRadius: '0.85rem',
          padding: '1.5rem 1.75rem',
          boxShadow:
            '0 15px 30px -10px rgba(0, 0, 0, 0.1)',
          boxSizing: 'border-box',
          border: '1px solid #eef2f7',
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '1.25rem',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              margin: '0 auto 0.5rem',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'linear-gradient(135deg, #2563eb, #4f46e5)',
              color: '#ffffff',
              boxShadow:
                '0 4px 12px rgba(37, 99, 235, 0.25)',
            }}
          >
            {mode === 'login' ? (
              <LockKeyhole size={20} />
            ) : (
              <Sparkles size={20} />
            )}
          </div>

          <h1
            style={{
              fontSize: '1.35rem',
              fontWeight: 700,
              color: '#111827',
              margin: '0 0 0.25rem',
            }}
          >
            Secure Notes
          </h1>

          <p
            style={{
              fontSize: '0.8rem',
              color: '#6b7280',
              margin: 0,
              lineHeight: '1.4',
            }}
          >
            {mode === 'login'
              ? 'Sign in to access your secure notes.'
              : 'Create your secure notes account.'}
          </p>

          {mode === 'register' && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                marginTop: '0.35rem',
                color: '#6b7280',
                fontSize: '0.7rem',
              }}
            >
              <ShieldCheck size={12} />
              New accounts start with user role
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              backgroundColor: '#fef2f2',
              color: '#dc2626',
              padding: '0.5rem 0.75rem',
              borderRadius: '0.5rem',
              fontSize: '0.8rem',
              marginBottom: '1rem',
              border: '1px solid #fecaca',
            }}
          >
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={submit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          {/* Name */}
          {mode === 'register' && (
            <label style={labelStyle}>
              Name

              <div style={inputWrapperStyle}>
                <User size={16} style={iconStyle} />

                <input
                  style={inputStyle}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="John Doe"
                  autoComplete="name"
                />
              </div>
            </label>
          )}

          {/* Email */}
          <label style={labelStyle}>
            Email Address

            <div style={inputWrapperStyle}>
              <Mail size={16} style={iconStyle} />

              <input
                type="email"
                style={inputStyle}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
            </div>
          </label>

          {/* Password */}
          <label style={labelStyle}>
            Password

            <div style={inputWrapperStyle}>
              <LockKeyhole size={16} style={iconStyle} />

              <input
                type={showPassword ? 'text' : 'password'}
                style={{
                  ...inputStyle,
                  paddingRight: '2.5rem',
                }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete={
                  mode === 'login'
                    ? 'current-password'
                    : 'new-password'
                }
                placeholder="••••••••"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
                style={{
                  position: 'absolute',
                  right: '0.6rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'transparent',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.2rem',
                }}
              >
                {showPassword ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}
              </button>
            </div>

            {mode === 'register' && (
              <span
                style={{
                  fontSize: '0.7rem',
                  color: '#6b7280',
                  fontWeight: 400,
                  marginTop: '0.25rem',
                }}
              >
                At least 8 chars (uppercase, lowercase & digit).
              </span>
            )}
          </label>

          {/* Interests */}
          {mode === 'register' && (
            <label style={labelStyle}>
              Interests

              <div style={inputWrapperStyle}>
                <Sparkles size={16} style={iconStyle} />

                <input
                  style={inputStyle}
                  value={interests}
                  onChange={(e) =>
                    setInterests(e.target.value)
                  }
                  placeholder="chess, reading, coding"
                />
              </div>

              <span
                style={{
                  fontSize: '0.7rem',
                  color: '#9ca3af',
                  fontWeight: 400,
                  marginTop: '0.2rem',
                }}
              >
                Separate multiple interests with commas.
              </span>
            </label>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={busy}
            style={{
              marginTop: '0.25rem',
              width: '100%',
              padding: '0.65rem',
              borderRadius: '0.5rem',
              background:
                busy
                  ? '#9ca3af'
                  : 'linear-gradient(135deg, #2563eb, #4f46e5)',
              color: '#ffffff',
              fontSize: '0.875rem',
              fontWeight: 600,
              border: 'none',
              cursor: busy ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
            }}
          >
            {busy ? (
              'Working…'
            ) : mode === 'login' ? (
              <>
                <LogIn size={16} />
                Sign in
              </>
            ) : (
              <>
                <UserPlus size={16} />
                Create account
              </>
            )}
          </button>
        </form>

        {/* Toggle */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '1rem',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setMode(
                mode === 'login'
                  ? 'register'
                  : 'login',
              );
              setError(null);
              setShowPassword(false);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#2563eb',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            {mode === 'login' ? (
              <>
                <UserPlus size={14} />
                Need an account? Register
              </>
            ) : (
              <>
                <LogIn size={14} />
                Already registered? Sign in
              </>
            )}
          </button>
        </div>

        {/* Demo credentials */}
        <div
          style={{
            marginTop: '1.25rem',
            paddingTop: '0.75rem',
            borderTop: '1px dashed #e5e7eb',
            fontSize: '0.7rem',
            color: '#9ca3af',
            textAlign: 'center',
            lineHeight: '1.4',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.25rem',
              marginBottom: '0.2rem',
            }}
          >
            <ShieldCheck size={12} />
            <strong>Demo credentials after seer run</strong>
          </div>

          <code>admin@example.com / Admin@12345</code>
        </div>
      </main>
    </div>
  );
}