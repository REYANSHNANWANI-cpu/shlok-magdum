import { motion } from 'framer-motion';
import { Trophy, Plus, Pencil, Trash2, Zap, Shield, Target } from 'lucide-react';
import type { FootballEntry } from '../types';

interface FootballSectionProps {
  entries: FootballEntry[];
  onAdd: () => void;
  onEdit: (entry: FootballEntry) => void;
  onDelete: (entry: FootballEntry) => void;
}

function getTypeStyle(type: string) {
  switch (type) {
    case 'Strength':
      return { icon: Zap, color: 'text-amber-300', badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300' };
    case 'Position':
      return { icon: Shield, color: 'text-sky-300', badge: 'border-sky-500/30 bg-sky-500/10 text-sky-300' };
    case 'Drill':
      return { icon: Target, color: 'text-emerald-300', badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' };
    default:
      return { icon: Trophy, color: 'text-rose-300', badge: 'border-rose-500/30 bg-rose-500/10 text-rose-300' };
  }
}

export default function FootballSection({ entries, onAdd, onEdit, onDelete }: FootballSectionProps) {
  return (
    <section id="football" className="border-b border-white/8 bg-[#0E1118] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              <Trophy className="h-3.5 w-3.5" /> On The Pitch
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Soccer Corner &amp; Pitch Log
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Shlok plays soccer (association football) alongside gaming and writing. Use this live pitch
              board to track favorite drills, playing roles, and memorable match notes.
            </p>
          </div>
          <button
            onClick={onAdd}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            <Plus className="h-4 w-4" /> Add Pitch Entry
          </button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-3xl border border-white/12 bg-[#131720]">
              <img
                src="/images/football-turf.svg"
                alt="Floodlit soccer pitch at night with classic black-and-white soccer ball on turf"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/95 via-[#0B0D12]/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                  Matchday Mindset
                </div>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Off the Controller, Onto the Turf
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Note: Entries here are customizable pitch-board items — edit or log real match moments,
                  positions, and favorite drills anytime.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {entries.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#131720]/50 p-10 text-center sm:col-span-2">
                <Trophy className="h-8 w-8 text-slate-600" />
                <p className="mt-2 text-sm text-slate-400">No pitch entries logged yet.</p>
                <button
                  onClick={onAdd}
                  className="mt-3 rounded-xl bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30"
                >
                  Log First Entry
                </button>
              </div>
            ) : (
              entries.map((entry, idx) => {
                const style = getTypeStyle(entry.entry_type);
                const Icon = style.icon;
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131720] p-5 transition hover:border-emerald-500/30"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${style.badge}`}>
                          <Icon className="h-3 w-3" /> {entry.entry_type}
                        </span>
                        <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                          {entry.intensity}
                        </span>
                      </div>
                      <h4 className="mt-3 font-display text-lg font-bold text-white">
                        {entry.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {entry.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-end gap-1 border-t border-white/8 pt-3">
                      <button
                        onClick={() => onEdit(entry)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/8 hover:text-white"
                        title="Edit entry"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(entry)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-300"
                        title="Delete entry"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
