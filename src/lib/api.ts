import type { ProfileMeta, Game, FootballEntry, GuestbookPost } from '../types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getProfile: () => request<ProfileMeta | null>('/api/profile'),
  updateProfile: (payload: Partial<ProfileMeta>) =>
    request<ProfileMeta>('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  getGames: () => request<Game[]>('/api/games'),
  createGame: (payload: Omit<Game, 'id' | 'created_at'>) =>
    request<Game>('/api/games', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateGame: (payload: Partial<Game> & { id: number }) =>
    request<Game>('/api/games', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteGame: (id: number) =>
    request<{ ok: boolean }>('/api/games', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    }),

  getFootball: () => request<FootballEntry[]>('/api/football'),
  createFootball: (payload: Omit<FootballEntry, 'id' | 'created_at'>) =>
    request<FootballEntry>('/api/football', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateFootball: (payload: FootballEntry) =>
    request<FootballEntry>('/api/football', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteFootball: (id: number) =>
    request<{ ok: boolean }>('/api/football', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    }),

  getGuestbook: () => request<GuestbookPost[]>('/api/guestbook'),
  createGuestbook: (payload: { author_name: string; topic_tag: string; message: string }) =>
    request<GuestbookPost>('/api/guestbook', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  cheerPost: (id: number) =>
    request<GuestbookPost>('/api/guestbook', {
      method: 'PUT',
      body: JSON.stringify({ id, action: 'cheer' }),
    }),
  deletePost: (id: number) =>
    request<{ ok: boolean }>('/api/guestbook', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    }),
};
