/**
 * The one place the frontend talks to the API.
 *
 * The backend returns a single envelope for every route, so this file is the
 * only thing that needs to know its shape — every caller receives plain data
 * or an ApiError.
 */

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'https://secure-notes-taking-backend.onrender.com/api/v1';

const TOKEN_KEY = 'secure-notes.token';

export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResult<T> {
  data: T;
  meta?: PageMeta;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code: string,
    public readonly details?: Array<{ field: string; message: string }>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const tokenStore = {
  get: (): string | null =>
    typeof window === 'undefined' ? null : window.localStorage.getItem(TOKEN_KEY),
  set: (token: string): void => window.localStorage.setItem(TOKEN_KEY, token),
  clear: (): void => window.localStorage.removeItem(TOKEN_KEY),
};

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResult<T>> {
  const token = tokenStore.get();

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (response.status === 204) {
    return { data: undefined as T };
  }

  const body = await response.json().catch(() => null);

  if (!response.ok || !body?.success) {
    const error = body?.error ?? {};
    // A revoked or expired token should drop the session rather than leave the
    // UI stuck retrying with a token the server has already rejected.
    if (response.status === 401) tokenStore.clear();

    throw new ApiError(
      error.message ?? `Request failed (${response.status})`,
      response.status,
      error.code ?? 'UNKNOWN',
      error.details,
    );
  }

  return { data: body.data as T, meta: body.meta as PageMeta | undefined };
}

/* ------------------------------------------------------------------ types -- */

export type Role = 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  interests: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

export interface InterestGroup {
  interest: string;
  userCount: number;
  users: Array<{ id: string; name: string; email: string }>;
}

export interface AuthPayload {
  token: string;
  expiresIn: string;
  user: User;
}

/* --------------------------------------------------------------- endpoints -- */

export const api = {
  login: (email: string, password: string) =>
    apiFetch<AuthPayload>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (name: string, email: string, password: string, interests: string[]) =>
    apiFetch<AuthPayload>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, interests }),
    }),

  me: () => apiFetch<User>('/auth/me'),

  notes: {
    list: (page: number, limit: number, scope: 'own' | 'all') =>
      apiFetch<Note[]>(`/notes?page=${page}&limit=${limit}&scope=${scope}`),
    create: (title: string, content: string) =>
      apiFetch<Note>('/notes', { method: 'POST', body: JSON.stringify({ title, content }) }),
    update: (id: string, patch: { title?: string; content?: string }) =>
      apiFetch<Note>(`/notes/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
    remove: (id: string) => apiFetch<void>(`/notes/${id}`, { method: 'DELETE' }),
  },

  users: {
    list: (page: number, limit: number) => apiFetch<User[]>(`/users?page=${page}&limit=${limit}`),
    create: (input: {
      name: string;
      email: string;
      password: string;
      role: Role;
      interests: string[];
    }) => apiFetch<User>('/users', { method: 'POST', body: JSON.stringify(input) }),
    update: (id: string, patch: Partial<Pick<User, 'name' | 'role' | 'isActive'>>) =>
      apiFetch<User>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
    remove: (id: string) => apiFetch<void>(`/users/${id}`, { method: 'DELETE' }),
    posts: (id: string, page: number, limit: number) =>
      apiFetch<{ user: { id: string; name: string; email: string }; posts: Post[] }>(
        `/users/${id}/posts?page=${page}&limit=${limit}`,
      ),
  },

  posts: {
    create: (title: string, body: string) =>
      apiFetch<Post>('/posts', { method: 'POST', body: JSON.stringify({ title, body }) }),
  },

  insights: {
    interests: (page: number, limit: number, interest?: string) =>
      apiFetch<InterestGroup[]>(
        `/insights/interests?page=${page}&limit=${limit}${interest ? `&interest=${encodeURIComponent(interest)}` : ''}`,
      ),
  },
};
