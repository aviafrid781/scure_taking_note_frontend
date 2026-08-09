'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  Sparkles,
  Search,
  X,
  Users,
  AlertCircle,
  Info,
  User as UserIcon,
  Layers,
} from 'lucide-react';

import { Pager } from '../../components/Pager';
import { Shell } from '../../components/Shell';
import { ApiError, api, type InterestGroup, type PageMeta } from '../../lib/api';

const LIMIT = 10;

/**
 * Scenario 1 — users grouped by interests.
 *
 * The whole result, including the pagination total, comes from a single
 * `aggregate()` call on the server: `$match -> $unwind -> $group -> $facet`.
 */
export default function InsightsPage() {
  const [groups, setGroups] = useState<InterestGroup[]>([]);
  const [meta, setMeta] = useState<PageMeta>();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState('');
  const [applied, setApplied] = useState('');
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const { data, meta: pageMeta } = await api.insights.interests(
        page,
        LIMIT,
        applied || undefined,
      );
      setGroups(data);
      setMeta(pageMeta);
      setError(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Failed to load insights',
      );
    }
  }, [page, applied]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <Shell>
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
            <Sparkles style={{ color: '#2563eb' }} size={28} />
            <h1
              style={{
                fontSize: '1.75rem',
                fontWeight: 700,
                color: '#111827',
                margin: 0,
              }}
            >
              Interest Insights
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
            Scenario 1. Single Aggregation Pipeline:{' '}
            <code>$match → $unwind → $group → $slice → $sort → $facet</code>.
            Served efficiently via <code>group_by_interests</code> multikey index.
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

        {/* Filter Toolbar */}
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '0.75rem',
            padding: '1rem 1.25rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            marginBottom: '1.5rem',
          }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setPage(1);
              setApplied(filter.trim());
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                position: 'relative',
                flex: '1',
                minWidth: '240px',
              }}
            >
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#9ca3af',
                }}
              />
              <input
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem 0.55rem 2.25rem',
                  borderRadius: '0.375rem',
                  border: '1px solid #d1d5db',
                  fontSize: '0.875rem',
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Search by interest (e.g. chess, reading)..."
              />
            </div>

            <button
              type="submit"
              style={{
                padding: '0.55rem 1.25rem',
                borderRadius: '0.375rem',
                backgroundColor: '#2563eb',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.875rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Filter
            </button>

            {applied && (
              <button
                type="button"
                onClick={() => {
                  setFilter('');
                  setApplied('');
                  setPage(1);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  padding: '0.55rem 0.85rem',
                  borderRadius: '0.375rem',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <X size={14} /> Clear Filter
              </button>
            )}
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
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Layers size={18} style={{ color: '#4f46e5' }} />
            {meta?.total ?? 0} Interest Group{meta?.total === 1 ? '' : 's'}
            {applied && (
              <span
                style={{
                  fontSize: '0.75rem',
                  backgroundColor: '#eff6ff',
                  color: '#2563eb',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontWeight: 500,
                }}
              >
                matching "{applied}"
              </span>
            )}
          </h2>
        </div>

        {/* Empty State */}
        {groups.length === 0 && (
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
            <Sparkles
              size={36}
              style={{
                color: '#d1d5db',
                marginBottom: '0.5rem',
                strokeWidth: 1.5,
              }}
            />
            <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>
              No interest groups found.
            </p>
          </div>
        )}

        {/* Interest Groups Cards Container */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          {groups.map((group) => (
            <article
              key={group.interest}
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
                {/* Interest Title & Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                    paddingBottom: '0.75rem',
                    borderBottom: '1px solid #f3f4f6',
                  }}
                >
                  <strong
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: '#111827',
                      textTransform: 'capitalize',
                    }}
                  >
                    {group.interest}
                  </strong>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      backgroundColor: '#eff6ff',
                      color: '#1d4ed8',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    <Users size={12} />
                    {group.userCount} {group.userCount === 1 ? 'user' : 'users'}
                  </span>
                </div>

                {/* User List */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  {group.users.map((user) => (
                    <div
                      key={user.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.4rem 0.6rem',
                        backgroundColor: '#f9fafb',
                        borderRadius: '0.375rem',
                        border: '1px solid #f3f4f6',
                        fontSize: '0.8rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          overflow: 'hidden',
                        }}
                      >
                        <UserIcon
                          size={13}
                          style={{ color: '#9ca3af', flexShrink: 0 }}
                        />
                        <Link
                          href={`/users/${user.id}/posts`}
                          style={{
                            fontWeight: 600,
                            color: '#2563eb',
                            textDecoration: 'none',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {user.name}
                        </Link>
                      </div>

                      <span
                        style={{
                          color: '#9ca3af',
                          fontSize: '0.75rem',
                          marginLeft: '0.5rem',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {user.email}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* $slice Limitation Info */}
              {group.userCount > group.users.length && (
                <div
                  style={{
                    marginTop: '1rem',
                    paddingTop: '0.6rem',
                    borderTop: '1px dashed #e5e7eb',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.35rem',
                    color: '#6b7280',
                    fontSize: '0.725rem',
                    lineHeight: '1.3',
                  }}
                >
                  <Info
                    size={13}
                    style={{
                      color: '#3b82f6',
                      flexShrink: 0,
                      marginTop: '0.1rem',
                    }}
                  />
                  <span>
                    Showing first {group.users.length} of {group.userCount}. Capped by{' '}
                    <code>$slice</code> to respect 16MB document limits.
                  </span>
                </div>
              )}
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
      </div>
    </Shell>
  );
}