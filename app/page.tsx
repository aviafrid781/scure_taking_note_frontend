'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useAuth } from '../lib/auth-context';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    router.replace(user ? '/notes' : '/login');
  }, [user, loading, router]);

  return (
    <main className="container">
      <p className="muted">Loading…</p>
    </main>
  );
}
