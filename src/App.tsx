import { useEffect, useState, useCallback } from 'react';
import { AlertCircle, CheckCircle2, X, RefreshCw } from 'lucide-react';
import { api } from './lib/api';
import type { ProfileMeta, Game, FootballEntry, GuestbookPost } from './types';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BookSection from './components/BookSection';
import GamesVault from './components/GamesVault';
import FootballSection from './components/FootballSection';
import GuestbookSection from './components/GuestbookSection';
import GameModal from './components/GameModal';
import FootballModal from './components/FootballModal';
import ProfileEditModal from './components/ProfileEditModal';
import LightboxModal from './components/LightboxModal';
import Footer from './components/Footer';

export default function App() {
  const [profile, setProfile] = useState<ProfileMeta | null>(null);
  const [games, setGames] = useState<Game[]>([]);
  const [football, setFootball] = useState<FootballEntry[]>([]);
  const [guestbook, setGuestbook] = useState<GuestbookPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [gameModalOpen, setGameModalOpen] = useState(false);
  const [editingGame, setEditingGame] = useState<Game | null>(null);

  const [footballModalOpen, setFootballModalOpen] = useState(false);
  const [editingFootball, setEditingFootball] = useState<FootballEntry | null>(null);

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string | null; caption: string }>({
    src: null,
    caption: '',
  });

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2800);
  }, []);

  const fetchAll = useCallback(async () => {
    setError(null);
    try {
      const [profileData, gamesData, footballData, guestbookData] = await Promise.all([
        api.getProfile(),
        api.getGames(),
        api.getFootball(),
        api.getGuestbook(),
      ]);
      setProfile(profileData);
      setGames(gamesData);
      setFootball(footballData);
      setGuestbook(guestbookData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load data from database.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleCopyHandle = () => {
    const handle = profile?.instagram_handle || '@shlok_magdum97';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(handle).then(
        () => showToast(`Copied ${handle} to clipboard`),
        () => showToast(`Instagram ID: ${handle}`)
      );
    } else {
      showToast(`Instagram ID: ${handle}`);
    }
  };

  const handleSaveProfile = async (payload: Partial<ProfileMeta>) => {
    await api.updateProfile(payload);
    const fresh = await api.getProfile();
    setProfile(fresh);
    showToast('Profile & book record updated');
  };

  const handleSaveGame = async (payload: Omit<Game, 'id' | 'created_at'>, id?: number) => {
    if (id) {
      await api.updateGame({ id, ...payload });
      showToast(`Updated "${payload.title}"`);
    } else {
      await api.createGame(payload);
      showToast(`Added "${payload.title}" to vault`);
    }
    const fresh = await api.getGames();
    setGames(fresh);
  };

  const handleToggleFavorite = async (game: Game) => {
    try {
      await api.updateGame({ id: game.id, is_favorite: !game.is_favorite });
      const fresh = await api.getGames();
      setGames(fresh);
      showToast(!game.is_favorite ? `Pinned "${game.title}"` : `Unpinned "${game.title}"`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed', 'error');
    }
  };

  const handleDeleteGame = async (game: Game) => {
    if (!window.confirm(`Remove "${game.title}" from the game vault?`)) return;
    try {
      await api.deleteGame(game.id);
      const fresh = await api.getGames();
      setGames(fresh);
      showToast(`Removed "${game.title}"`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed', 'error');
    }
  };

  const handleSaveFootball = async (
    payload: Omit<FootballEntry, 'id' | 'created_at'>,
    id?: number
  ) => {
    if (id) {
      await api.updateFootball({ id, ...payload });
      showToast('Updated pitch entry');
    } else {
      await api.createFootball(payload);
      showToast('Added pitch entry');
    }
    const fresh = await api.getFootball();
    setFootball(fresh);
  };

  const handleDeleteFootball = async (entry: FootballEntry) => {
    if (!window.confirm(`Delete "${entry.title}"?`)) return;
    try {
      await api.deleteFootball(entry.id);
      const fresh = await api.getFootball();
      setFootball(fresh);
      showToast('Removed pitch entry');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed', 'error');
    }
  };

  const handleCreatePost = async (payload: {
    author_name: string;
    topic_tag: string;
    message: string;
  }) => {
    await api.createGuestbook(payload);
    const fresh = await api.getGuestbook();
    setGuestbook(fresh);
    showToast('Shoutout published to wall!');
  };

  const handleCheerPost = async (id: number) => {
    try {
      await api.cheerPost(id);
      const fresh = await api.getGuestbook();
      setGuestbook(fresh);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Could not cheer post', 'error');
    }
  };

  const handleDeletePost = async (id: number) => {
    if (!window.confirm('Delete this shoutout from the wall?')) return;
    try {
      await api.deletePost(id);
      const fresh = await api.getGuestbook();
      setGuestbook(fresh);
      showToast('Shoutout removed');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Delete failed', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 text-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-[#F5A524]" />
        <p className="mt-4 font-display text-lg font-semibold text-white">
          Loading Shlok Magdum Archive...
        </p>
        <p className="mt-1 font-mono text-xs text-slate-400">Syncing live records from Supabase</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 text-center">
        <div className="max-w-md rounded-3xl border border-rose-500/30 bg-[#131720] p-8">
          <AlertCircle className="mx-auto h-10 w-10 text-rose-400" />
          <h1 className="mt-4 font-display text-xl font-bold text-white">
            Could not load database
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            {error || 'No profile record was found in the database yet.'}
          </p>
          <button
            onClick={() => {
              setLoading(true);
              fetchAll();
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F5A524] px-5 py-2.5 text-sm font-semibold text-[#0B0D12] hover:bg-[#FBBF24]"
          >
            <RefreshCw className="h-4 w-4" /> Retry
          </button>
        </div>
      </div>
    );
  }

  const completedGames = games.filter((g) => g.status === 'Completed').length;
  const pokemonCount = games.filter((g) => g.category === 'Pokemon').length;

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F4F5F7]">
      <Navbar instagramHandle={profile.instagram_handle} onCopyHandle={handleCopyHandle} />

      <main>
        <HeroSection
          profile={profile}
          totalGames={games.length}
          completedGames={completedGames}
          pokemonCount={pokemonCount}
          footballCount={football.length}
          guestbookCount={guestbook.length}
          onCopyHandle={handleCopyHandle}
          onEditProfile={() => setProfileModalOpen(true)}
        />

        <BookSection
          profile={profile}
          onZoomImage={(src, caption) => setLightbox({ src, caption })}
          onEditBook={() => setProfileModalOpen(true)}
        />

        <GamesVault
          games={games}
          onAddGame={() => {
            setEditingGame(null);
            setGameModalOpen(true);
          }}
          onEditGame={(g) => {
            setEditingGame(g);
            setGameModalOpen(true);
          }}
          onToggleFavorite={handleToggleFavorite}
          onDeleteGame={handleDeleteGame}
        />

        <FootballSection
          entries={football}
          onAdd={() => {
            setEditingFootball(null);
            setFootballModalOpen(true);
          }}
          onEdit={(entry) => {
            setEditingFootball(entry);
            setFootballModalOpen(true);
          }}
          onDelete={handleDeleteFootball}
        />

        <GuestbookSection
          posts={guestbook}
          onCreatePost={handleCreatePost}
          onCheerPost={handleCheerPost}
          onDeletePost={handleDeletePost}
        />
      </main>

      <Footer
        displayName={profile.display_name}
        instagramHandle={profile.instagram_handle}
      />

      <GameModal
        open={gameModalOpen}
        game={editingGame}
        onClose={() => setGameModalOpen(false)}
        onSave={handleSaveGame}
      />

      <FootballModal
        open={footballModalOpen}
        entry={editingFootball}
        onClose={() => setFootballModalOpen(false)}
        onSave={handleSaveFootball}
      />

      <ProfileEditModal
        open={profileModalOpen}
        profile={profile}
        onClose={() => setProfileModalOpen(false)}
        onSave={handleSaveProfile}
      />

      <LightboxModal
        src={lightbox.src}
        caption={lightbox.caption}
        onClose={() => setLightbox({ src: null, caption: '' })}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#161B26] px-4 py-3 text-sm font-medium text-white shadow-2xl">
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 text-rose-400" />
          )}
          <span>{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            className="ml-1 text-slate-400 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
