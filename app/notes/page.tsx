'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  FileText,
  PlusCircle,
  Edit3,
  Trash2,
  X,
  Clock,
  AlertCircle,
  CheckCircle2,
  StickyNote,
  Loader2,
} from 'lucide-react';

import { Pager } from '../../components/Pager';
import { Shell } from '../../components/Shell';
import { ApiError, api, type Note, type PageMeta } from '../../lib/api';

const LIMIT = 10;

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [meta, setMeta] = useState<PageMeta>();
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editing, setEditing] = useState<Note | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      // scope=own — the API scopes to the authenticated user
      const { data, meta: pageMeta } = await api.notes.list(page, LIMIT, 'own');
      setNotes(data);
      setMeta(pageMeta);
      setError(null);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    void load();
  }, [load]);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    try {
      if (editing) {
        await api.notes.update(editing.id, { title, content });
        setEditing(null);
      } else {
        await api.notes.create(title, content);
      }
      setTitle('');
      setContent('');
      setPage(1);
      await load();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Failed to save note');
    } finally {
      setSubmitting(false);
    }
  }

  async function remove(id: string, noteTitle: string) {
    if (!confirm(`Are you sure you want to delete "${noteTitle}"?`)) return;
    try {
      await api.notes.remove(id);
      // If deleting currently edited item, clear editor state
      if (editing?.id === id) {
        handleCancel();
      }
      await load();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Failed to delete note');
    }
  }

  function handleCancel() {
    setEditing(null);
    setTitle('');
    setContent('');
  }

  return (
    <Shell>
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '1rem 0',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Page Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <StickyNote style={{ color: '#2563eb' }} size={28} />
            <h1
              style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                color: '#111827',
                margin: 0,
              }}
            >
              My Notes
            </h1>
          </div>
          <p
            style={{
              color: '#6b7280',
              fontSize: '0.875rem',
              marginTop: '0.35rem',
            }}
          >
            Served by <code>notes.find({'{ owner }'}).sort({'{ createdAt: -1 }'})</code> — utilizing <code>list_notes_by_owner</code> index.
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

        {/* Add / Edit Note Form Card */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: editing ? '2px solid #2563eb' : '1px solid #e5e7eb',
            borderRadius: '0.75rem',
            padding: '1.25rem 1.5rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            marginBottom: '2rem',
            transition: 'border-color 0.2s',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1rem',
              color: editing ? '#2563eb' : '#111827',
            }}
          >
            {editing ? <Edit3 size={18} /> : <PlusCircle size={18} />}
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>
              {editing ? 'Edit Note' : 'Create New Note'}
            </h2>
          </div>

          <form onSubmit={save} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <input
                style={{
                  width: '100%',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #d1d5db',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                placeholder="Note Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <textarea
                style={{
                  width: '100%',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #d1d5db',
                  fontSize: '0.875rem',
                  outline: 'none',
                  minHeight: '100px',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                  fontFamily: 'inherit',
                }}
                placeholder="Write your note content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                type="submit"
                disabled={submitting}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.55rem 1.25rem',
                  borderRadius: '0.375rem',
                  backgroundColor: editing ? '#2563eb' : '#16a34a',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  border: 'none',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  opacity: submitting ? 0.7 : 1,
                }}
              >
                {submitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : editing ? (
                  <CheckCircle2 size={16} />
                ) : (
                  <PlusCircle size={16} />
                )}
                {editing ? 'Save Changes' : 'Add Note'}
              </button>

              {editing && (
                <button
                  type="button"
                  onClick={handleCancel}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    padding: '0.55rem 1rem',
                    borderRadius: '0.375rem',
                    backgroundColor: '#f3f4f6',
                    color: '#374151',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <X size={16} /> Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Section Counter */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <h2
            style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              color: '#374151',
              margin: 0,
            }}
          >
            Your Notes ({meta?.total ?? 0})
          </h2>
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '3rem 0',
              color: '#6b7280',
            }}
          >
            <Loader2 size={24} className="animate-spin" />
          </div>
        ) : (
          <>
            {/* Empty State */}
            {notes.length === 0 && (
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px dashed #d1d5db',
                  borderRadius: '0.75rem',
                  padding: '3rem 1rem',
                  textAlign: 'center',
                  color: '#6b7280',
                }}
              >
                <FileText
                  size={40}
                  style={{
                    color: '#d1d5db',
                    marginBottom: '0.5rem',
                    strokeWidth: 1.5,
                  }}
                />
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>
                  Nothing here yet. Create your first note above!
                </p>
              </div>
            )}

            {/* Notes Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '1rem',
                marginBottom: '1.5rem',
              }}
            >
              {notes.map((note) => (
                <article
                  key={note.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    padding: '1.25rem',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <header
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.25rem',
                        marginBottom: '0.75rem',
                        paddingBottom: '0.5rem',
                        borderBottom: '1px solid #f3f4f6',
                      }}
                    >
                      <strong
                        style={{
                          fontSize: '1.05rem',
                          color: '#111827',
                          wordBreak: 'break-word',
                        }}
                      >
                        {note.title}
                      </strong>
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.75rem',
                          color: '#9ca3af',
                        }}
                      >
                        <Clock size={12} />
                        {new Date(note.createdAt).toLocaleString(undefined, {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </span>
                    </header>

                    <p
                      style={{
                        whiteSpace: 'pre-wrap',
                        color: '#4b5563',
                        fontSize: '0.875rem',
                        lineHeight: '1.5',
                        margin: '0 0 1rem 0',
                        wordBreak: 'break-word',
                      }}
                    >
                      {note.content}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid #f3f4f6',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(note);
                        setTitle(note.title);
                        setContent(note.content);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.35rem 0.65rem',
                        borderRadius: '0.375rem',
                        backgroundColor: '#eff6ff',
                        color: '#1d4ed8',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <Edit3 size={13} /> Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => remove(note.id, note.title)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        padding: '0.35rem 0.65rem',
                        borderRadius: '0.375rem',
                        backgroundColor: '#fef2f2',
                        color: '#dc2626',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '0.75rem',
                padding: '0.75rem 1rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              }}
            >
              <Pager meta={meta} onChange={setPage} />
            </div>
          </>
        )}
      </div>
    </Shell>
  );
}