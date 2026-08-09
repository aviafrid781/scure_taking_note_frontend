'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  PenTool,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

import { Shell } from '../../components/Shell';
import { ApiError, api } from '../../lib/api';
import { useAuth } from '../../lib/auth-context';

/**
 * Writing side of the Posts collection. Reading happens on
 * `/users/[id]/posts`, which is the Scenario 2 aggregation — there is no
 * global posts feed, because supporting one would require an index no other
 * query needs.
 */
export default function PostsPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setSaved(false);

    try {
      await api.posts.create(title, body);
      setTitle('');
      setBody('');
      setSaved(true);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Failed to create post',
      );
    }
  }

  return (
    <Shell>
      <div
        style={{
          maxWidth: '760px',
          margin: '0 auto',
          padding: '1rem 0',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Page Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PenTool style={{ color: '#2563eb' }} size={28} />
            <h1
              style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                color: '#111827',
                margin: 0,
              }}
            >
              Create New Post
            </h1>
          </div>
          <p
            style={{
              color: '#6b7280',
              fontSize: '0.875rem',
              marginTop: '0.35rem',
              lineHeight: '1.4',
            }}
          >
            Posts are public. Read them back through the Scenario 2 view for any user.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#dc2626',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
            }}
          >
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Success Alert */}
        {saved && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: '#f0fdf4',
              border: '1px solid #bbf7d0',
              color: '#15803d',
              padding: '0.75rem 1rem',
              borderRadius: '0.5rem',
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} />
              <span>Post successfully published!</span>
            </div>
            {user && (
              <button
                type="button"
                onClick={() => router.push(`/users/${user.id}/posts`)}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#15803d',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                }}
              >
                View Post <ExternalLink size={12} />
              </button>
            )}
          </div>
        )}

        {/* Editor Form Card */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            marginBottom: '1.5rem',
          }}
        >
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '0.4rem',
                }}
              >
                Title
              </label>
              <input
                style={{
                  width: '100%',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #d1d5db',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                placeholder="Enter a descriptive post title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: '#374151',
                  marginBottom: '0.4rem',
                }}
              >
                Body Content
              </label>
              <textarea
                style={{
                  width: '100%',
                  padding: '0.75rem 0.85rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #d1d5db',
                  fontSize: '0.875rem',
                  outline: 'none',
                  minHeight: '180px',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit',
                  lineHeight: '1.5',
                }}
                placeholder="Share your thoughts with the community..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '0.5rem' }}>
              <button
                type="submit"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.6rem 1.5rem',
                  borderRadius: '0.375rem',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <Send size={15} /> Publish
              </button>
            </div>
          </form>
        </div>

        {/* Action Link Footer */}
        {user && (
          <div
            style={{
              backgroundColor: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: '0.75rem',
              padding: '1rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563', fontSize: '0.875rem' }}>
              <BookOpen size={18} style={{ color: '#4f46e5' }} />
              <span>Want to review all your published content?</span>
            </div>
            <button
              type="button"
              onClick={() => router.push(`/users/${user.id}/posts`)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.85rem',
                borderRadius: '0.375rem',
                backgroundColor: '#ffffff',
                border: '1px solid #d1d5db',
                color: '#374151',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View my posts (Scenario 2) <ExternalLink size={13} />
            </button>
          </div>
        )}
      </div>
    </Shell>
  );
}