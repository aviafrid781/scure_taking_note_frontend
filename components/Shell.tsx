'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

import { useAuth } from '../lib/auth-context';

/**
 * Layout + client-side route guard.
 *
 * The guard here is a convenience, not a security boundary — every rule it
 * expresses is enforced again by the API, which is the only place that
 * matters. A user who edits `localStorage` gets a different set of links and
 * exactly the same 403s.
 */
export function Shell({
  children,
  requireAuth = true,
  requireAdmin = false,
}: {
  children: ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
}) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (requireAuth && !user) router.replace('/login');
    if (requireAdmin && user && user.role !== 'admin') router.replace('/notes');
  }, [loading, user, requireAuth, requireAdmin, router]);

  if (loading) return <main className="container"><p className="muted">Loading…</p></main>;
  if (requireAuth && !user) return null;
  if (requireAdmin && user?.role !== 'admin') return null;

  const links = [
    { href: '/notes', label: 'My notes' },
    { href: '/posts', label: 'My posts' },
    { href: '/insights', label: 'Interests (Scenario 1)' },
    ...(user?.role === 'admin'
      ? [
          { href: '/admin/users', label: 'Users' },
          { href: '/admin/notes', label: 'All notes' },
        ]
      : []),
  ];

  return (
    <>
      <header>
        <nav className="container nav">
          <strong>Secure Notes</strong>
          {user &&
            links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            ))}
          <span className="spacer" />
          {user && (
            <>
              <span className="muted">
                {user.email} <span className="badge">{user.role}</span>
              </span>
              <button type="button" onClick={logout} className="link">
                Sign out
              </button>
            </>
          )}
        </nav>
      </header>
      <main className="container">{children}</main>
    </>
  );
}
