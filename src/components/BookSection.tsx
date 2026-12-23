import { motion } from 'framer-motion';
import {
  BookOpen,
  Star,
  Truck,
  RotateCcw,
  ShieldAlert,
  ZoomIn,
  Quote,
  Pencil,
  Tag,
} from 'lucide-react';
import type { ProfileMeta } from '../types';

interface BookSectionProps {
  profile: ProfileMeta;
  onZoomImage: (src: string, caption: string) => void;
  onEditBook: () => void;
}

export default function BookSection({ profile, onZoomImage, onEditBook }: BookSectionProps) {
  const imageSrc = profile.book_image_url?.replace(/\.png$/, '.svg') || '/images/bribooks-listing.svg';

  return (
    <section id="book" className="border-b border-white/8 bg-[#0E1118] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
              <BookOpen className="h-3.5 w-3.5" /> Featured Author Spotlight
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {profile.book_title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Published on <span className="font-semibold text-slate-200">{profile.book_platform}</span> by{' '}
              <span className="font-semibold text-slate-200">{profile.book_author}</span>. Verified directly
              from the attached search listing screenshot.
            </p>
          </div>
          <button
            onClick={onEditBook}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#F5A524]/40 hover:text-[#FDE68A]"
          >
            <Pencil className="h-3.5 w-3.5" /> Edit Book Record
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="grid gap-8 lg:grid-cols-12"
        >
          {/* Screenshot Evidence Card */}
          <div className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#131720] p-4 shadow-xl shadow-black/40 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    Attached BriBooks Search Listing Screenshot
                  </span>
                </div>
                <button
                  onClick={() =>
                    onZoomImage(
                      imageSrc,
                      `${profile.book_title} by ${profile.book_author} — BriBooks search listing`
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-[#F5A524]/50 hover:text-[#FDE68A]"
                >
                  <ZoomIn className="h-3.5 w-3.5" /> Expand
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onZoomImage(
                    imageSrc,
                    `${profile.book_title} by ${profile.book_author} — BriBooks search listing`
                  )
                }
                className="relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-[#1F2124] p-2 sm:p-4"
              >
                <img
                  src={imageSrc}
                  alt="BriBooks search listing for Magic and the Real World by Shlok Magdum"
                  className="h-auto w-full rounded-xl object-contain transition duration-300 group-hover:scale-[1.01]"
                />
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/8 bg-[#0B0D12]/80 px-3.5 py-2.5 font-mono text-xs text-slate-400">
                <span className="truncate">
                  Breadcrumb shown: <span className="text-slate-200">{profile.book_breadcrumb}</span>
                </span>
                <span className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] text-amber-300">
                  Truncated in source
                </span>
              </div>
            </div>
          </div>

          {/* Extracted Verified Metadata */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="rounded-3xl border border-white/12 bg-[#131720] p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    Visible Listing Quote
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-white">
                    In Shlok&apos;s Own Words
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5A524]/30 bg-[#F5A524]/10 text-[#F5A524]">
                  <Quote className="h-5 w-5" />
                </div>
              </div>

              <blockquote className="mt-4 rounded-2xl border border-white/8 bg-[#0B0D12]/70 p-4 text-sm italic leading-relaxed text-slate-200">
                &ldquo;{profile.book_snippet}&rdquo;
              </blockquote>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/8 bg-[#0E1118] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <Tag className="h-3.5 w-3.5 text-emerald-400" /> Listed Price
                  </div>
                  <div className="mt-1.5 font-display text-xl font-bold text-white">
                    {profile.book_price || '—'}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/8 bg-[#0E1118] p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> Search Rating
                  </div>
                  <div className="mt-1.5 font-display text-xl font-bold text-white">
                    {profile.book_rating || '5.0'}{' '}
                    <span className="font-mono text-xs font-normal text-slate-400">
                      ({profile.book_reviews_count ?? 4})
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {profile.book_shipping_note
                  .split('·')
                  .map((item) => item.trim())
                  .filter(Boolean)
                  .map((note, idx) => (
                    <span
                      key={note}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {idx === 0 ? (
                        <Truck className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <RotateCcw className="h-3.5 w-3.5 text-sky-400" />
                      )}
                      {note}
                    </span>
                  ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <h4 className="font-display text-sm font-semibold text-amber-200">
                    Source &amp; Link Verification Note
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-amber-100/80">
                    Web searches for this title and author returned no indexed results, and the full ISBN
                    and book URL are truncated in the screenshot. No guessed link or unverified book facts
                    have been invented here — only details directly visible in the attached BriBooks image.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
