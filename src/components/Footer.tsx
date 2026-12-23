import { Instagram, Database, ExternalLink } from 'lucide-react';

interface FooterProps {
  displayName: string;
  instagramHandle: string;
}

export default function Footer({ displayName, instagramHandle }: FooterProps) {
  const cleanHandle = instagramHandle.replace(/^@/, '');
  const instagramUrl = `https://www.instagram.com/${cleanHandle}/`;

  return (
    <footer className="border-t border-white/8 bg-[#080A0E] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <div className="font-display text-base font-bold text-white">
            {displayName} — <span className="text-[#F5A524]">Author · Gamer · Soccer</span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
            <Database className="h-3 w-3 text-emerald-500" />
            Full-stack database archive powered by Supabase Postgres
          </p>
        </div>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-[#F5A524]/40 hover:text-[#FDE68A]"
        >
          <Instagram className="h-4 w-4 text-pink-400" />
          <span>{instagramHandle}</span>
          <ExternalLink className="h-3 w-3 text-slate-400" />
        </a>
      </div>
    </footer>
  );
}
