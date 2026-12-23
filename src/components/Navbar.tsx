import { useState } from 'react';
import { Menu, X, Copy, Check, Instagram, Database } from 'lucide-react';

interface NavbarProps {
  instagramHandle: string;
  onCopyHandle: () => void;
}

const navLinks = [
  { href: '#overview', label: 'Overview' },
  { href: '#book', label: 'The Book' },
  { href: '#games', label: 'Game Vault' },
  { href: '#football', label: 'Soccer' },
  { href: '#wall', label: 'Shoutouts' },
];

export default function Navbar({ instagramHandle, onCopyHandle }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopyHandle();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0B0D12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#overview" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F5A524]/40 bg-[#F5A524]/15 font-display text-sm font-bold text-[#F5A524] transition group-hover:scale-105 group-hover:bg-[#F5A524] group-hover:text-[#0B0D12]">
            SM
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 font-display text-sm font-bold tracking-wide text-white">
              SHLOK MAGDUM
              <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400 sm:inline-flex items-center gap-1">
                <Database className="h-2.5 w-2.5" /> LIVE DB
              </span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
              Author · Gamer · Soccer
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/6 hover:text-[#F5A524]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-[#F5A524]/50 hover:bg-[#F5A524]/10 hover:text-[#FDE68A]"
            title="Copy Instagram handle"
          >
            <Instagram className="h-3.5 w-3.5 text-[#F5A524]" />
            <span>{instagramHandle}</span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3 w-3 text-slate-400" />
            )}
          </button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/8 bg-[#0E1118] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/6 hover:text-[#F5A524]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                handleCopy();
                setOpen(false);
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#F5A524]/40 bg-[#F5A524]/10 px-4 py-2.5 font-mono text-xs font-medium text-[#FDE68A]"
            >
              <Instagram className="h-4 w-4 text-[#F5A524]" />
              Copy {instagramHandle}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
