import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gamepad2,
  Plus,
  Search,
  Heart,
  Pencil,
  Trash2,
  CheckCircle2,
  Sparkles,
  Crosshair,
  Car,
  Sword,
  Map,
  Star,
  Clock,
  Bookmark,
} from 'lucide-react';
import type { Game } from '../types';

interface GamesVaultProps {
  games: Game[];
  onAddGame: () => void;
  onEditGame: (game: Game) => void;
  onToggleFavorite: (game: Game) => void;
  onDeleteGame: (game: Game) => void;
}

const CATEGORIES = ['All', 'Pokemon', 'Shooter', 'Open World', 'Racing', 'Action & Stealth'] as const;

function CategoryIcon({ category, className }: { category: string; className?: string }) {
  switch (category) {
    case 'Pokemon':
      return <Sparkles className={className} />;
    case 'Shooter':
      return <Crosshair className={className} />;
    case 'Racing':
      return <Car className={className} />;
    case 'Open World':
      return <Map className={className} />;
    default:
      return <Sword className={className} />;
  }
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'Completed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
        <CheckCircle2 className="h-3 w-3" /> Completed
      </span>
    );
  }
  if (status === 'Playing') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
        <Clock className="h-3 w-3" /> Playing
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300">
      <Bookmark className="h-3 w-3" /> Wishlist
    </span>
  );
}

export default function GamesVault({
  games,
  onAddGame,
  onEditGame,
  onToggleFavorite,
  onDeleteGame,
}: GamesVaultProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'year_desc' | 'year_asc' | 'title'>('default');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: games.length };
    for (const g of games) {
      counts[g.category] = (counts[g.category] || 0) + 1;
    }
    return counts;
  }, [games]);

  const pokemonGames = useMemo(
    () => games.filter((g) => g.category === 'Pokemon'),
    [games]
  );

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = games.filter((g) => {
      if (selectedCategory !== 'All' && g.category !== selectedCategory) return false;
      if (selectedStatus !== 'All' && g.status !== selectedStatus) return false;
      if (onlyFavorites && !g.is_favorite) return false;
      if (q) {
        return (
          g.title.toLowerCase().includes(q) ||
          g.franchise.toLowerCase().includes(q) ||
          g.platform.toLowerCase().includes(q) ||
          g.sub_type.toLowerCase().includes(q) ||
          (g.notes && g.notes.toLowerCase().includes(q))
        );
      }
      return true;
    });

    if (sortBy === 'year_desc') {
      return [...list].sort((a, b) => (b.release_year || 0) - (a.release_year || 0));
    }
    if (sortBy === 'year_asc') {
      return [...list].sort((a, b) => (a.release_year || 9999) - (b.release_year || 9999));
    }
    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [games, selectedCategory, selectedStatus, onlyFavorites, searchQuery, sortBy]);

  return (
    <section id="games" className="border-b border-white/8 bg-[#0B0D12] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#F5A524]/35 bg-[#F5A524]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FDE68A]">
              <Gamepad2 className="h-3.5 w-3.5 text-[#F5A524]" /> Full-Stack Game Vault
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Completed Classics &amp; Pokémon Hall of Fame
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Every game Shlok has conquered — stored live in Postgres. Filter by franchise, favorite
              legendary picks, edit notes, or add the next completion.
            </p>
          </div>
          <button
            onClick={onAddGame}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#F5A524] px-4 py-2.5 text-sm font-semibold text-[#0B0D12] shadow-lg shadow-[#F5A524]/15 transition hover:bg-[#FBBF24]"
          >
            <Plus className="h-4 w-4" /> Add Game
          </button>
        </div>

        {/* Pokémon Enthusiast Spotlight Banner */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-emerald-500/25 bg-[#121922] shadow-xl">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative min-h-[200px] lg:col-span-5">
              <img
                src="/images/pokemon-zone.png"
                alt="Retro handheld monster adventure atmospheric world"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121922] via-[#121922]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#121922]/25 lg:to-[#121922]" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                <Sparkles className="h-3 w-3" /> Pokémon Enthusiast · {pokemonGames.length} Logged
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Sinnoh, Kanto, Johto, Hoenn — &amp; Quetzal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                From classic handheld regions to the popular ROM hack <span className="font-semibold text-emerald-300">Pokémon Quetzal</span>,
                the Pokédex journey is a centerpiece of Shlok&apos;s gaming log.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {pokemonGames.map((pk) => (
                  <button
                    key={pk.id}
                    onClick={() => {
                      setSelectedCategory('Pokemon');
                      setSearchQuery('');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                      pk.sub_type === 'ROM Hack'
                        ? 'border-violet-400/40 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25'
                        : 'border-white/12 bg-white/6 text-slate-200 hover:border-emerald-400/40 hover:text-emerald-200'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: pk.accent_color || '#10B981' }}
                    />
                    {pk.title.replace('Pokémon ', '')}
                    {pk.sub_type === 'ROM Hack' && (
                      <span className="rounded bg-violet-400/25 px-1 font-mono text-[9px] uppercase text-violet-200">
                        ROM
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#131720] p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#F5A524] text-[#0B0D12] shadow-sm'
                        : 'border border-white/8 bg-[#0B0D12]/60 text-slate-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {cat === 'Pokemon' ? 'Pokémon' : cat}
                    <span
                      className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                        active ? 'bg-black/20 text-[#0B0D12]' : 'bg-white/8 text-slate-400'
                      }`}
                    >
                      {categoryCounts[cat] || 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search games, platform..."
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
                />
              </div>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#0B0D12] px-2.5 py-1.5 text-xs text-slate-200 focus:border-[#F5A524]/60 focus:outline-none"
                aria-label="Filter by status"
              >
                <option value="All">All Status</option>
                <option value="Completed">Completed</option>
                <option value="Playing">Playing</option>
                <option value="Wishlist">Wishlist</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-white/10 bg-[#0B0D12] px-2.5 py-1.5 text-xs text-slate-200 focus:border-[#F5A524]/60 focus:outline-none"
                aria-label="Sort games"
              >
                <option value="default">Favorites First</option>
                <option value="year_desc">Newest First</option>
                <option value="year_asc">Classic First</option>
                <option value="title">A → Z</option>
              </select>

              <button
                onClick={() => setOnlyFavorites((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                  onlyFavorites
                    ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                    : 'border-white/10 bg-[#0B0D12] text-slate-300 hover:border-white/25'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-rose-400 text-rose-400' : ''}`} />
                Favs
              </button>
            </div>
          </div>
        </div>

        {/* Game Grid */}
        {filteredGames.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-white/15 bg-[#131720]/60 py-14 text-center">
            <Gamepad2 className="mx-auto h-10 w-10 text-slate-600" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">No matching games</h3>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing your filters or add a new game to the vault.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStatus('All');
                setOnlyFavorites(false);
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game) => (
                <motion.article
                  key={game.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.22 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#131720] p-5 transition hover:border-white/25 hover:bg-[#171C27]"
                >
                  {/* Top Accent Strip */}
                  <div
                    className="absolute inset-x-0 top-0 h-1 opacity-85"
                    style={{ backgroundColor: game.accent_color || '#F5A524' }}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12]"
                          style={{ color: game.accent_color || '#F5A524' }}
                        >
                          <CategoryIcon category={game.category} className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {game.franchise}
                          </div>
                          <div className="text-[11px] font-medium text-slate-300">
                            {game.sub_type || game.category}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onToggleFavorite(game)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/8 hover:text-rose-400"
                        title={game.is_favorite ? 'Remove favorite' : 'Mark as favorite'}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            game.is_favorite ? 'fill-rose-500 text-rose-500' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white group-hover:text-[#FDE68A] transition">
                      {game.title}
                    </h3>

                    {game.notes ? (
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {game.notes}
                      </p>
                    ) : (
                      <p className="mt-2 text-xs italic text-slate-500">
                        Click edit to add your favorite memory or run note.
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-white/8 pt-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={game.status} />
                      <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                        {game.rating !== null && game.rating !== undefined && (
                          <span className="inline-flex items-center gap-0.5 text-amber-300">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                            {Number(game.rating).toFixed(1)}
                          </span>
                        )}
                        {game.release_year && <span>{game.release_year}</span>}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[10px] text-slate-500">
                        {game.platform}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onEditGame(game)}
                          className="rounded-lg border border-transparent p-1.5 text-slate-400 transition hover:border-white/10 hover:bg-white/8 hover:text-white"
                          title="Edit game"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteGame(game)}
                          className="rounded-lg border border-transparent p-1.5 text-slate-400 transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-300"
                          title="Delete game"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
