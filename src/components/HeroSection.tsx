import { motion } from 'framer-motion';
import {
  BookOpen,
  Gamepad2,
  Instagram,
  Sparkles,
  Trophy,
  Copy,
  ArrowDownRight,
  ExternalLink,
  Pencil,
  Flame,
} from 'lucide-react';
import type { ProfileMeta } from '../types';

interface HeroSectionProps {
  profile: ProfileMeta;
  totalGames: number;
  completedGames: number;
  pokemonCount: number;
  footballCount: number;
  guestbookCount: number;
  onCopyHandle: () => void;
  onEditProfile: () => void;
}

export default function HeroSection({
  profile,
  totalGames,
  completedGames,
  pokemonCount,
  footballCount,
  guestbookCount,
  onCopyHandle,
  onEditProfile,
}: HeroSectionProps) {
  const cleanHandle = profile.instagram_handle.replace(/^@/, '');

  const stats = [
    {
      label: 'Completed Games',
      value: completedGames,
      sub: `${totalGames} total logged`,
      icon: Gamepad2,
      color: 'text-[#F5A524]',
      ring: 'border-[#F5A524]/25 bg-[#F5A524]/8',
    },
    {
      label: 'Pokémon Cleared',
      value: pokemonCount,
      sub: 'Incl. Quetzal ROM hack',
      icon: Sparkles,
      color: 'text-emerald-400',
      ring: 'border-emerald-500/25 bg-emerald-500/8',
    },
    {
      label: 'BriBooks Title',
      value: '5.0★',
      sub: profile.book_price ? `${profile.book_price} listing` : 'Screenshot verified',
      icon: BookOpen,
      color: 'text-sky-400',
      ring: 'border-sky-500/25 bg-sky-500/8',
    },
    {
      label: 'Pitch & Wall',
      value: `${footballCount} / ${guestbookCount}`,
      sub: 'Soccer logs · Shoutouts',
      icon: Trophy,
      color: 'text-rose-400',
      ring: 'border-rose-500/25 bg-rose-500/8',
    },
  ];

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-white/8 bg-[#0B0D12] bg-grid-subtle"
    >
      <div className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full glow-amber blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-12 h-[360px] w-[360px] rounded-full glow-emerald blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F5A524]/40 bg-[#F5A524]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
                <Flame className="h-3.5 w-3.5 text-[#F5A524]" />
                {profile.marathi_badge || 'Full-Stack Profile'}
              </span>
              <button
                onClick={onEditProfile}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <Pencil className="h-3 w-3" /> Edit Dossier
              </button>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[64px] lg:leading-[1.03]">
              {profile.display_name}
              <span className="block bg-gradient-to-r from-[#F5A524] via-[#FDE68A] to-emerald-400 bg-clip-text text-transparent">
                Author. Gamer. Soccer Player.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#games"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5A524] px-5 py-3 text-sm font-semibold text-[#0B0D12] shadow-lg shadow-[#F5A524]/20 transition hover:bg-[#FBBF24] active:scale-[0.99]"
              >
                <Gamepad2 className="h-4 w-4" />
                Explore Game Vault
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#book"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#F5A524]/50 hover:bg-white/10"
              >
                <BookOpen className="h-4 w-4 text-emerald-400" />
                BriBooks Listing
              </a>

              <div className="inline-flex items-center overflow-hidden rounded-xl border border-white/12 bg-[#131720]">
                <button
                  onClick={onCopyHandle}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 font-mono text-xs text-slate-200 transition hover:bg-white/8 hover:text-[#FDE68A]"
                  title="Copy Instagram ID"
                >
                  <Instagram className="h-4 w-4 text-pink-400" />
                  {profile.instagram_handle}
                  <Copy className="h-3 w-3 text-slate-400" />
                </button>
                <a
                  href={`https://www.instagram.com/${cleanHandle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-l border-white/10 px-2.5 py-2.5 text-slate-400 transition hover:bg-white/8 hover:text-white"
                  title={`Open @${cleanHandle} on Instagram`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#131720] p-3 shadow-2xl shadow-black/50">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/8 bg-[#0E1118]">
                <img
                  src="/images/hero-dossier.svg"
                  alt="Stylized still life of a book, game controller, and classic round soccer ball"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/90 via-[#0B0D12]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#FDE68A]">
                      Collector File · #001
                    </div>
                    <div className="font-display text-lg font-bold text-white">
                      {profile.tagline}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/20 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300 backdrop-blur-md">
                    PG-DB SYNC
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {stats.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/8 bg-[#0E1118]/90 p-3.5 transition hover:border-white/20"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {item.label}
                        </span>
                        <span className={`flex h-7 w-7 items-center justify-center rounded-lg border ${item.ring}`}>
                          <Icon className={`h-3.5 w-3.5 ${item.color}`} />
                        </span>
                      </div>
                      <div className="mt-2 font-display text-2xl font-bold text-white">
                        {item.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-400">{item.sub}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
