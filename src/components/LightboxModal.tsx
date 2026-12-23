import { X } from 'lucide-react';

interface LightboxModalProps {
  src: string | null;
  caption: string;
  onClose: () => void;
}

export default function LightboxModal({ src, caption, onClose }: LightboxModalProps) {
  if (!src) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#131720] p-3 shadow-2xl sm:p-4"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-black/70 p-2 text-white transition hover:bg-black"
          aria-label="Close image preview"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          src={src}
          alt={caption}
          className="max-h-[75vh] w-full rounded-2xl bg-[#1F2124] object-contain"
        />
        <p className="mt-3 text-center font-mono text-xs text-slate-300">{caption}</p>
      </div>
    </div>
  );
}
