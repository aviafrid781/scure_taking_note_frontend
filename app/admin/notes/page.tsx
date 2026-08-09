'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  FileText,
  Trash2,
  Calendar,
  User,
  AlertCircle,
  Clock,
  ShieldAlert,
} from 'lucide-react';

import { Pager } from '../../../components/Pager';
import { Shell } from '../../../components/Shell';
import { ApiError, api, type Note, type PageMeta } from '../../../lib/api';

const LIMIT = 15;

/** Admin view of everyone's notes — `GET /notes?scope=all`. */
export default function AdminNotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [meta, setMeta] = useState<PageMeta>();
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const { data, meta: pageMeta } = await api.notes.list(page, LIMIT, 'all');
      setNotes(data);
      setMeta(pageMeta);
      setError(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Failed to load notes',
      );
    }
  }, [page]);

  useEffect(() => {
    void load();
  }, [load]);

  async function remove(id: string, title: string) {
    if (!confirm(`Are you sure you want to delete note "${title}"?`)) return;

    try {
      await api.notes.remove(id);
      await load();
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Failed to delete note',
      );
    }
  }

  return (
    <Shell requireAdmin>
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '1rem 0',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Page Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText style={{ color: '#2563eb' }} size={28} />
            <h1
              style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                color: '#111827',
                margin: 0,
              }}
            >
              All System Notes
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
            <code>GET /notes?scope=all</code> — Scoped globally for system administration.
            Served by <code>list_all_notes_by_recency</code>.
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

        {/* Table Card Container */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '0.75rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            overflow: 'hidden',
          }}
        >
          {/* Card Table Header Info */}
          <div
            style={{
              padding: '1rem 1.5rem',
              borderBottom: '1px solid #e5e7eb',
              backgroundColor: '#f9fafb',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: '1rem',
                fontWeight: 600,
                color: '#374151',
              }}
            >
              Total Notes ({meta?.total ?? 0})
            </h3>
            <span
              style={{
                fontSize: '0.75rem',
                color: '#6b7280',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <ShieldAlert size={14} style={{ color: '#d97706' }} />
              Admin Moderation View
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                textAlign: 'left',
                fontSize: '0.875rem',
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: '#f9fafb',
                    borderBottom: '1px solid #e5e7eb',
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    fontSize: '0.75rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  <th style={thStyle}>Title & Content</th>
                  <th style={thStyle}>Owner ID</th>
                  <th style={thStyle}>Created At</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {notes.map((note) => (
                  <tr
                    key={note.id}
                    style={{
                      borderBottom: '1px solid #f3f4f6',
                      transition: 'background-color 0.15s',
                    }}
                  >
                    <td style={{ ...tdStyle, maxWidth: '400px' }}>
                      <div
                        style={{
                          fontWeight: 600,
                          color: '#111827',
                          fontSize: '0.95rem',
                          marginBottom: '0.2rem',
                        }}
                      >
                        {note.title}
                      </div>
                      <div
                        style={{
                          color: '#6b7280',
                          fontSize: '0.8rem',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {note.content}
                      </div>
                    </td>

                    <td style={tdStyle}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          color: '#4b5563',
                          fontFamily: 'monospace',
                          backgroundColor: '#f3f4f6',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '0.375rem',
                          fontSize: '0.75rem',
                        }}
                      >
                        <User size={12} style={{ color: '#9ca3af' }} />
                        {note.ownerId}
                      </div>
                    </td>

                    <td style={{ ...tdStyle, color: '#6b7280' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.8rem',
                        }}
                      >
                        <Clock size={14} style={{ color: '#9ca3af' }} />
                        {new Date(note.createdAt).toLocaleString(undefined, {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </div>
                    </td>

                    <td style={{ ...tdStyle, textAlign: 'right' }}>
                      <button
                        type="button"
                        onClick={() => remove(note.id, note.title)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.35rem 0.6rem',
                          borderRadius: '0.375rem',
                          backgroundColor: '#fef2f2',
                          color: '#dc2626',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                        title="Delete Note"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {notes.length === 0 && (
            <div
              style={{
                textAlign: 'center',
                padding: '3rem 1rem',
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
                No notes found in system.
              </p>
            </div>
          )}

          {/* Pagination Footer */}
          <div
            style={{
              padding: '1rem 1.5rem',
              borderTop: '1px solid #e5e7eb',
              backgroundColor: '#ffffff',
            }}
          >
            <Pager meta={meta} onChange={setPage} />
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* Common Table Styles */
const thStyle: React.CSSProperties = {
  padding: '0.75rem 1rem',
  fontWeight: 600,
};

const tdStyle: React.CSSProperties = {
  padding: '0.85rem 1rem',
  verticalAlign: 'middle',
};