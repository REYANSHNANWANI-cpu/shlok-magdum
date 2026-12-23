import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, MessageSquarePlus, Send, Trash2 } from 'lucide-react';
import type { GuestbookPost } from '../types';

interface GuestbookSectionProps {
  posts: GuestbookPost[];
  onCreatePost: (payload: { author_name: string; topic_tag: string; message: string }) => Promise<void>;
  onCheerPost: (id: number) => Promise<void>;
  onDeletePost: (id: number) => Promise<void>;
}

const TAGS = ['Shoutout', 'Book', 'Pokémon', 'Gaming', 'Soccer'];

function tagColor(tag: string) {
  switch (tag) {
    case 'Book':
      return 'border-sky-500/30 bg-sky-500/12 text-sky-300';
    case 'Pokémon':
      return 'border-emerald-500/30 bg-emerald-500/12 text-emerald-300';
    case 'Gaming':
      return 'border-violet-500/30 bg-violet-500/12 text-violet-300';
    case 'Soccer':
      return 'border-lime-500/30 bg-lime-500/12 text-lime-300';
    default:
      return 'border-[#F5A524]/35 bg-[#F5A524]/15 text-[#FDE68A]';
  }
}

export default function GuestbookSection({
  posts,
  onCreatePost,
  onCheerPost,
  onDeletePost,
}: GuestbookSectionProps) {
  const [authorName, setAuthorName] = useState('');
  const [topicTag, setTopicTag] = useState('Shoutout');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!authorName.trim()) {
      setError('Please enter your name or handle.');
      return;
    }
    if (!message.trim()) {
      setError('Write a quick shoutout, game pick, or message.');
      return;
    }
    setSubmitting(true);
    try {
      await onCreatePost({
        author_name: authorName.trim(),
        topic_tag: topicTag,
        message: message.trim(),
      });
      setAuthorName('');
      setMessage('');
      setTopicTag('Shoutout');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not post shoutout');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="wall" className="bg-[#0B0D12] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#F5A524]/35 bg-[#F5A524]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#FDE68A]">
            <Flame className="h-3.5 w-3.5 text-[#F5A524]" /> Interactive Shoutout Wall
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Drop a Shoutout Note
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Recommend the next classic game, give props for <span className="text-slate-200">Magic and the Real World</span>,
            or hype up the soccer squad. Every post and upvote persists in Supabase.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="sticky top-24 rounded-3xl border border-white/12 bg-[#131720] p-6"
            >
              <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <MessageSquarePlus className="h-5 w-5 text-[#F5A524]" />
                Post a Shoutout
              </div>

              {error && (
                <div className="mt-3 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                  {error}
                </div>
              )}

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Your Name / Handle *
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  maxLength={60}
                  placeholder="e.g. Rohan / @friend"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Topic Tag
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TAGS.map((tag) => (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => setTopicTag(tag)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                        topicTag === tag
                          ? 'border-[#F5A524] bg-[#F5A524] text-[#0B0D12]'
                          : 'border-white/10 bg-[#0B0D12] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message *
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  maxLength={400}
                  placeholder="Drop a salute, favorite Pokémon team tip, or next game suggestion..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0D12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#F5A524]/60 focus:outline-none"
                />
                <div className="mt-1 text-right font-mono text-[10px] text-slate-500">
                  {message.length}/400
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5A524] px-4 py-3 text-sm font-semibold text-[#0B0D12] transition hover:bg-[#FBBF24] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Posting...' : 'Publish to Wall'}
              </button>
            </form>
          </div>

          {/* Posts */}
          <div className="space-y-4 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {posts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-white/15 bg-[#131720]/50 p-12 text-center text-sm text-slate-400">
                  Be the first to drop a shoutout note for Shlok!
                </div>
              ) : (
                posts.map((post) => (
                  <motion.div
                    key={post.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="rounded-2xl border border-white/10 bg-[#131720] p-5 transition hover:border-white/20"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#F5A524]/30 to-emerald-500/20 font-display text-xs font-bold text-white">
                          {post.author_name.slice(0, 1).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{post.author_name}</div>
                          {post.created_at && (
                            <div className="font-mono text-[10px] text-slate-500">
                              {new Date(post.created_at).toLocaleDateString(undefined, {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${tagColor(
                          post.topic_tag
                        )}`}
                      >
                        {post.topic_tag}
                      </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-200">{post.message}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3">
                      <button
                        onClick={() => onCheerPost(post.id)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F5A524]/30 bg-[#F5A524]/10 px-3 py-1 text-xs font-semibold text-[#FDE68A] transition hover:bg-[#F5A524]/20 active:scale-95"
                      >
                        <Flame className="h-3.5 w-3.5 text-[#F5A524]" />
                        Cheers <span className="font-mono">{post.cheers}</span>
                      </button>

                      <button
                        onClick={() => onDeletePost(post.id)}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-300"
                        title="Delete shoutout"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
