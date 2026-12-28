import { ArrowUp } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-base-content/10 bg-base-200/40 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <span className="flex h-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent px-2.5 font-display text-[10px] font-extrabold tracking-tight text-primary-content">
            {profileData.brandMark}
          </span>
          <p className="text-xs text-base-content/65">
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-base-content">{profileData.brandName}</span> •{' '}
            {profileData.name}. Built with React, DaisyUI &amp; anime.js.
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="btn btn-ghost btn-sm rounded-full border border-base-content/12 px-4 text-xs hover:border-primary/40"
        >
          Kembali ke atas
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
