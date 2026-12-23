import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Game } from '../types';

interface GameModalProps {
  open: boolean;
  game: Game | null;
  onClose: () => void;
  onSave: (payload: Omit<Game, 'id' | 'created_at'>, id?: number) => Promise<void>;
}

const ACCENT_PRESETS = [
  { label: 'Amber', hex: '#F5A524' },
  { label: 'Emerald', hex: '#10B981' },
  { label: 'Sky', hex: '#38BDF8' },
  { label: 'Violet', hex: '#A78BFA' },
  { label: 'Rose', hex: '#FB7185' },
  { label: 'Lime', hex: '#A3E635' },
];

export default function GameModal({ open, game, onClose, onSave }: GameModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Pokemon');
  const [subType, setSubType] = useState('Classic');
  const [franchise, setFranchise] = useState('');
  const [platform, setPlatform] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [status, setStatus] = useState('Completed');
  const [rating, setRating] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [notes, setNotes] = useState('');
  const [accentColor, setAccentColor] = useState('#F5A524');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    if (game) {
      setTitle(game.title);
      setCategory(game.category);
      setSubType(game.sub_type || 'Classic');
      setFranchise(game.franchise || '');
      setPlatform(game.platform || '');
      setReleaseYear(game.release_year ? String(game.release_year) : '');
      setStatus(game.status || 'Completed');
      setRating(game.rating !== null && game.rating !== undefined ? String(game.rating) : '');
      setIsFavorite(Boolean(game.is_favorite));
      setNotes(game.notes || '');
      setAccentColor(game.accent_color || '#F5A524');
    } else {
      setTitle('');
      setCategory('Pokemon');
      setSubType('Classic');
      setFranchise('');
      setPlatform('PC');
      setReleaseYear('');
      setStatus('Completed');
      setRating('');
      setIsFavorite(false);
      setNotes('');
      setAccentColor('#F5A524');
    }
  }, [open, game]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError('Game title is required.');
      return;
    }
    const yearNum = releaseYear.trim() ? Number(releaseYear) : null;
    if (releaseYear.trim() && (!Number.isInteger(yearNum) || yearNum! < 1970 || yearNum! > 2030)) {
      setError('Release year must be between 1970 and 2030.');
      return;
    }
    const ratingNum = rating.trim() ? Number(rating) : null;
    if (rating.trim() && (Number.isNaN(ratingNum!) || ratingNum! < 0 || ratingNum! > 10)) {
      setError('Rating must be between 0 and 10.');
      return;
    }

    setSaving(true);
    try {
      await onSave(
        {
          title: title.trim(),
          category,
          sub_type: subType.trim() || 'Classic',
          franchise: franchise.trim() || category,
          platform: platform.trim() || 'PC / Console',
          release_year: yearNum,
          status,
          rating: ratingNum,
          is_favorite: isFavorite,
          notes: notes.trim(),
          accent_color: accentColor,
        },
        game?.id
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save game');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/12 bg-[#131720] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-white">
            {game ? 'Edit Game Record' : 'Add New Game'}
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
            <label className="mb-1 block text-xs font-medium text-slate-300">Game Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Pokémon Emerald"
              className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2.5 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              >
                <option value="Pokemon">Pokémon</option>
                <option value="Shooter">Shooter</option>
                <option value="Open World">Open World</option>
                <option value="Racing">Racing</option>
                <option value="Action & Stealth">Action &amp; Stealth</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2.5 text-sm text-white focus:border-[#F5A524]/60 focus:outline-none"
              >
                <option value="Completed">Completed</option>
                <option value="Playing">Playing</option>
                <option value="Wishlist">Wishlist</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Franchise</label>
              <input
                type="text"
                value={franchise}
                onChange={(e) => setFranchise(e.target.value)}
                placeholder="e.g. Call of Duty"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Sub-Type</label>
              <input
                type="text"
                value={subType}
                onChange={(e) => setSubType(e.target.value)}
                placeholder="Mainline / ROM Hack / Classic"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-3 sm:col-span-1">
              <label className="mb-1 block text-xs font-medium text-slate-300">Release Year</label>
              <input
                type="number"
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
                placeholder="2005"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
            <div className="col-span-3 sm:col-span-1">
              <label className="mb-1 block text-xs font-medium text-slate-300">Score (0–10)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="10"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
            <div className="col-span-3 sm:col-span-1">
              <label className="mb-1 block text-xs font-medium text-slate-300">Platform</label>
              <input
                type="text"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                placeholder="PC / GBA / DS"
                className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">Card Accent Color</label>
            <div className="flex flex-wrap gap-2">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.hex}
                  onClick={() => setAccentColor(preset.hex)}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition ${
                    accentColor === preset.hex ? 'scale-110 border-white' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: preset.hex }}
                  title={preset.label}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Favorite boss, starter Pokémon, best mission..."
              className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-200">
            <input
              type="checkbox"
              checked={isFavorite}
              onChange={(e) => setIsFavorite(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-[#0B0D12] accent-[#F5A524]"
            />
            Pin to Favorites
          </label>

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
              {saving ? 'Saving...' : game ? 'Update Game' : 'Add to Vault'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
