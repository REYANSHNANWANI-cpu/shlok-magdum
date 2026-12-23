import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { ProfileMeta } from '../types';

interface ProfileEditModalProps {
  open: boolean;
  profile: ProfileMeta | null;
  onClose: () => void;
  onSave: (payload: Partial<ProfileMeta>) => Promise<void>;
}

export default function ProfileEditModal({ open, profile, onClose, onSave }: ProfileEditModalProps) {
  const [form, setForm] = useState<Partial<ProfileMeta>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !profile) return;
    setError(null);
    setForm({ ...profile });
  }, [open, profile]);

  if (!open || !profile) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.display_name?.trim()) {
      setError('Display name is required.');
      return;
    }
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-white/12 bg-[#131720] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-white">Edit Profile &amp; Book Record</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Display Name *</label>
              <input
                type="text"
                value={form.display_name || ''}
                onChange={(e) => setForm({ ...form, display_name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Instagram ID</label>
              <input
                type="text"
                value={form.instagram_handle || ''}
                onChange={(e) => setForm({ ...form, instagram_handle: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 font-mono text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Tagline</label>
              <input
                type="text"
                value={form.tagline || ''}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Profile Badge</label>
              <input
                type="text"
                value={form.marathi_badge || ''}
                onChange={(e) => setForm({ ...form, marathi_badge: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Bio</label>
            <textarea
              rows={3}
              value={form.bio || ''}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
            />
          </div>

          <div className="border-t border-white/8 pt-4">
            <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#F5A524]">
              BriBooks Record Details
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Book Title</label>
                <input
                  type="text"
                  value={form.book_title || ''}
                  onChange={(e) => setForm({ ...form, book_title: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Price Listed</label>
                <input
                  type="text"
                  value={form.book_price || ''}
                  onChange={(e) => setForm({ ...form, book_price: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-xs font-medium text-slate-300">Visible Listing Snippet</label>
              <textarea
                rows={3}
                value={form.book_snippet || ''}
                onChange={(e) => setForm({ ...form, book_snippet: e.target.value })}
                className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Rating</label>
                <input
                  type="text"
                  value={form.book_rating || ''}
                  onChange={(e) => setForm({ ...form, book_rating: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Review Count</label>
                <input
                  type="number"
                  value={form.book_reviews_count ?? 4}
                  onChange={(e) => setForm({ ...form, book_reviews_count: Number(e.target.value) })}
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-white/8 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#F5A524] px-5 py-2 text-sm font-semibold text-[#0B0D12] hover:bg-[#FBBF24] disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
