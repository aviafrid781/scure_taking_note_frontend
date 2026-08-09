'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  UserPlus,
  Users,
  Shield,
  UserCheck,
  UserX,
  Trash2,
  FileText,
  Mail,
  Lock,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

import { Pager } from '../../../components/Pager';
import { Shell } from '../../../components/Shell';
import { ApiError, api, type PageMeta, type Role, type User } from '../../../lib/api';
import { useAuth } from '../../../lib/auth-context';

const LIMIT = 10;

export default function AdminUsersPage() {
  const { user: me } = useAuth();

  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<PageMeta>();
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user' as Role,
    interests: '',
  });

  const load = useCallback(async () => {
    try {
      const { data, meta: pageMeta } = await api.users.list(page, LIMIT);
      setUsers(data);
      setMeta(pageMeta);
      setError(null);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Failed to load users');
    }
  }, [page]);

  useEffect(() => {
    void load();
  }, [load]);

  function report(caught: unknown, fallback: string) {
    const message =
      caught instanceof ApiError
        ? [caught.message, ...(caught.details ?? []).map((d) => `${d.field}: ${d.message}`)].join(
            ' — ',
          )
        : fallback;
    setError(message);
  }

  async function create(event: React.FormEvent) {
    event.preventDefault();
    try {
      await api.users.create({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        interests: form.interests
          .split(',')
          .map((v) => v.trim())
          .filter(Boolean),
      });
      setForm({ name: '', email: '', password: '', role: 'user', interests: '' });
      setPage(1);
      await load();
    } catch (caught) {
      report(caught, 'Failed to create user');
    }
  }

  async function setRole(target: User, role: Role) {
    try {
      await api.users.update(target.id, { role });
      await load();
    } catch (caught) {
      report(caught, 'Failed to update user');
    }
  }

  async function toggleActive(target: User) {
    try {
      await api.users.update(target.id, { isActive: !target.isActive });
      await load();
    } catch (caught) {
      report(caught, 'Failed to update user');
    }
  }

  async function remove(target: User) {
    if (!confirm(`Are you sure you want to delete user ${target.name}?`)) return;
    try {
      await api.users.remove(target.id);
      await load();
    } catch (caught) {
      report(caught, 'Failed to delete user');
    }
  }

  return (
    <Shell requireAdmin>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '1rem 0', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        
        {/* Page Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users style={{ color: '#2563eb' }} size={28} />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#111827', margin: 0 }}>
              User Management
            </h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            <code>users.find({'{}'}).sort({'{ createdAt: -1 }'})</code> — using <code>list_users_by_recency</code> index.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            padding: '0.75rem 1rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem',
            fontSize: '0.875rem'
          }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Add User Card */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: '0.75rem',
          padding: '1.25rem 1.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#111827' }}>
            <UserPlus size={18} style={{ color: '#2563eb' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Add New User</h2>
          </div>

          <form onSubmit={create} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem' }}>Name</label>
              <input
                style={inputStyle}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem' }}>Email</label>
              <input
                type="email"
                style={inputStyle}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="user@example.com"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem' }}>Password</label>
              <input
                type="password"
                style={inputStyle}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem' }}>Role</label>
              <select
                style={inputStyle}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value as Role })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem' }}>Interests (comma separated)</label>
              <input
                style={inputStyle}
                value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
                placeholder="chess, reading, coding"
              />
            </div>

            <div>
              <button type="submit" style={primaryButtonStyle}>
                Create User
              </button>
            </div>
          </form>
        </div>

        {/* Table Card */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e5e7eb',
          borderRadius: '0.75rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e5e7eb', backgroundColor: '#f9fafb', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#374151' }}>
              Total Users ({meta?.total ?? 0})
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb', color: '#6b7280', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Email</th>
                  <th style={thStyle}>Role</th>
                  <th style={thStyle}>Interests</th>
                  <th style={thStyle}>Status</th>
                  <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((row) => {
                  const isSelf = row.id === me?.id;
                  return (
                    <tr key={row.id} style={{ borderBottom: '1px solid #f3f4f6', transition: 'background-color 0.15s' }}>
                      <td style={tdStyle}>
                        <span style={{ fontWeight: 600, color: '#111827' }}>{row.name}</span>
                        {isSelf && <span style={{ marginLeft: '0.35rem', fontSize: '0.75rem', backgroundColor: '#eff6ff', color: '#2563eb', padding: '0.1rem 0.4rem', borderRadius: '0.25rem', fontWeight: 500 }}>(you)</span>}
                      </td>
                      <td style={{ ...tdStyle, color: '#4b5563' }}>{row.email}</td>
                      <td style={tdStyle}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '0.375rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          backgroundColor: row.role === 'admin' ? '#fef3c7' : '#f3f4f6',
                          color: row.role === 'admin' ? '#92400e' : '#374151',
                        }}>
                          {row.role === 'admin' && <Shield size={12} />}
                          {row.role}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, color: '#6b7280', maxWidth: '200px' }}>
                        <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {row.interests.join(', ') || '—'}
                        </div>
                      </td>
                      <td style={tdStyle}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '0.375rem',
                          fontSize: '0.75rem',
                          fontWeight: 500,
                          backgroundColor: row.isActive ? '#dcfce7' : '#fee2e2',
                          color: row.isActive ? '#166534' : '#991b1b',
                        }}>
                          {row.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td style={{ ...tdStyle, textAlign: 'right' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.5rem' }}>
                          <Link href={`/users/${row.id}/posts`} style={actionButtonStyle('#eff6ff', '#1d4ed8')} title="View Posts">
                            <FileText size={14} /> Posts
                          </Link>

                          {!isSelf && (
                            <>
                              <button
                                type="button"
                                style={actionButtonStyle('#f3f4f6', '#374151')}
                                onClick={() => setRole(row, row.role === 'admin' ? 'user' : 'admin')}
                              >
                                Make {row.role === 'admin' ? 'user' : 'admin'}
                              </button>

                              <button
                                type="button"
                                style={actionButtonStyle(row.isActive ? '#fef2f2' : '#f0fdf4', row.isActive ? '#b91c1c' : '#15803d')}
                                onClick={() => toggleActive(row)}
                              >
                                {row.isActive ? 'Disable' : 'Enable'}
                              </button>

                              <button
                                type="button"
                                style={actionButtonStyle('#fef2f2', '#dc2626')}
                                onClick={() => remove(row)}
                                title="Delete User"
                              >
                                <Trash2 size={14} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e5e7eb' }}>
            <Pager meta={meta} onChange={setPage} />
          </div>
        </div>

      </div>
    </Shell>
  );
}

/* Helper Inline Styles */
const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.5rem 0.75rem',
  borderRadius: '0.375rem',
  border: '1px solid #d1d5db',
  fontSize: '0.875rem',
  outline: 'none',
  boxSizing: 'border-box',
};

const primaryButtonStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.55rem 1rem',
  borderRadius: '0.375rem',
  backgroundColor: '#2563eb',
  color: '#ffffff',
  fontWeight: 600,
  fontSize: '0.875rem',
  border: 'none',
  cursor: 'pointer',
};

const thStyle: React.CSSProperties = {
  padding: '0.75rem 1rem',
  fontWeight: 600,
};

const tdStyle: React.CSSProperties = {
  padding: '0.85rem 1rem',
  verticalAlign: 'middle',
};

function actionButtonStyle(bgColor: string, color: string): React.CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    padding: '0.35rem 0.6rem',
    borderRadius: '0.375rem',
    backgroundColor: bgColor,
    color: color,
    fontSize: '0.75rem',
    fontWeight: 500,
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.15s ease',
  };
}