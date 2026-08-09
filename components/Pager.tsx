'use client';

import type { PageMeta } from '../lib/api';

/** Shared pagination control — every list endpoint returns the same meta. */
export function Pager({
  meta,
  onChange,
}: {
  meta: PageMeta | undefined;
  onChange: (page: number) => void;
}) {
  if (!meta || meta.totalPages <= 1) return null;

  return (
    <div className="pager">
      <button type="button" disabled={!meta.hasPrev} onClick={() => onChange(meta.page - 1)}>
        Previous
      </button>
      <span className="muted">
        Page {meta.page} of {meta.totalPages} · {meta.total} total
      </span>
      <button type="button" disabled={!meta.hasNext} onClick={() => onChange(meta.page + 1)}>
        Next
      </button>
    </div>
  );
}
