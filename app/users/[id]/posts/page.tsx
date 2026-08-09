'use client';

import { useParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

import { Pager } from '../../../../components/Pager';
import { Shell } from '../../../../components/Shell';
import { ApiError, api, type PageMeta, type Post } from '../../../../lib/api';

const LIMIT = 10;

/**
 * Scenario 2 — a particular user's posts, retrieved with a single aggregation
 * pipeline containing a `$lookup`.
 */
export default function UserPostsPage() {
  const params = useParams<{ id: string }>();
  const userId = params.id;

  const [author, setAuthor] = useState<{ id: string; name: string; email: string } | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [meta, setMeta] = useState<PageMeta>();
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const { data, meta: pageMeta } = await api.users.posts(userId, page, LIMIT);
      setAuthor(data.user);
      setPosts(data.posts);
      setMeta(pageMeta);
      setError(null);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Failed to load posts');
    }
  }, [userId, page]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <Shell>
      <h1>{author ? `Posts by ${author.name}` : 'Posts'}</h1>
      <p className="muted">
        Scenario 2. One pipeline on <code>users</code>:{' '}
        <code>$match {'{ _id }'} → $lookup posts</code>. Sort, skip and limit run{' '}
        <em>inside</em> the lookup sub-pipeline, so <code>lookup_posts_by_author</code> serves
        both the join and the ordering. Posts are public — any signed-in user can open this page.
      </p>

      {error && <p className="error">{error}</p>}

      {author && (
        <p className="muted">
          {author.email} · {meta?.total ?? 0} post{meta?.total === 1 ? '' : 's'}
        </p>
      )}

      {posts.length === 0 && !error && <p className="muted">This user has not posted yet.</p>}

      {posts.map((post) => (
        <article key={post.id} className="card">
          <header>
            <strong>{post.title}</strong>
            <span className="muted">{new Date(post.createdAt).toLocaleString()}</span>
          </header>
          <p style={{ whiteSpace: 'pre-wrap', margin: '0.4rem 0 0' }}>{post.body}</p>
        </article>
      ))}

      <Pager meta={meta} onChange={setPage} />
    </Shell>
  );
}
