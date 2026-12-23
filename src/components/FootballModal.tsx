import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { FootballEntry } from '../types';

interface FootballModalProps {
  open: boolean;
  entry: FootballEntry | null;
  onClose: () => void;
  onSave: (payload: Omit<FootballEntry, 'id' | 'created_at'>, id?: number) => Promise<void>;
}

export default function FootballModal({ open, entry, onClose, onSave }: FootballModalProps) {
  const [title, setTitle] = useState('');
  const [entryType, setEntryType] = useState('Drill');
  const [intensity, setIntensity] = useState('Core');
  const [summary, setSummary] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (entry) {
      setTitle(entry.title);
      setEntryType(entry.entry_type);
      setIntensity(entry.intensity);
      setSummary(entry.summary || '');
    } else {
      setTitle('');
      setEntryType('Drill');
      setIntensity('Core');
      setSummary('');
    }
  }, [open, entry]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required.');
      return;
    }
    setSaving(true);
    try {
      await onSave(
        {
          title: title.trim(),
          entry_type: entryType,
          intensity,
          summary: summary.trim(),
        },
        entry?.id
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save entry');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-white/12 bg-[#131720] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-white">
            {entry ? 'Edit Pitch Entry' : 'Add Pitch Entry'}
          </h3>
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
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Evening Turf 5v5"
              className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Type</label>
              <select
                value={entryType}
                onChange={(e) => setEntryType(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              >
                <option value="Strength">Strength</option>
                <option value="Position">Position</option>
                <option value="Drill">Drill</option>
                <option value="Match Note">Match Note</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Level</label>
              <select
                value={intensity}
                onChange={(e) => setIntensity(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2.5 text-sm text-white focus:border-emerald-400/60 focus:outline-none"
              >
                <option value="Core">Core</option>
                <option value="Casual">Casual</option>
                <option value="Competitive">Competitive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Summary</label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={3}
              placeholder="Write a short note about this soccer focus or session..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none"
            />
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
              className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-[#0B0D12] hover:bg-emerald-400 disabled:opacity-60"
            >
              {saving ? 'Saving...' : entry ? 'Update Entry' : 'Save Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
