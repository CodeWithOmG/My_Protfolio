import React from 'react';
import { ArrowUp, BrainCircuit, Heart } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-black/10 dark:border-white/10 section-surface-alt backdrop-blur-sm text-apple-muted text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-black/5 dark:bg-white/10 flex items-center justify-center text-apple-accent">
            <BrainCircuit className="w-4 h-4" />
          </div>
          <div>
            <span className="text-apple-text font-bold text-sm block">
              {personalData.name}
            </span>
            <span className="text-[11px] text-apple-muted">
              {personalData.college}
            </span>
          </div>
        </div>

        {/* Center: Copyright */}
        <div className="flex items-center gap-1 text-[11px] text-apple-muted">
          <span>&copy; { } Thank You For Visiting.</span>
        </div>

        {/* Right: Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/15 border border-black/10 dark:border-white/10 text-apple-text transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
