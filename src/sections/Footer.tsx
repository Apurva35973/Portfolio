import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { MagneticButton } from '../components/MagneticButton';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-12">
      <div className="marquee-wrapper mb-10 overflow-hidden border-y border-[var(--border)] py-4">
        <div className="marquee-track gap-10">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span
              key={idx}
              className="font-display text-2xl font-extrabold uppercase tracking-wider text-[var(--text)]/20 sm:text-4xl"
            >
              {PORTFOLIO_DATA.profile.name} · {PORTFOLIO_DATA.profile.role} ·
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}. Crafted with React, Tailwind &amp; Framer Motion.
        </p>

        <div className="flex items-center gap-5">
          <a href="#about" className="hover:text-[var(--text)]">
            About
          </a>
          <a href="#projects" className="hover:text-[var(--text)]">
            Projects
          </a>
          <a href="#contact" className="hover:text-[var(--text)]">
            Contact
          </a>
          <MagneticButton>
            <a
              href="#top"
              aria-label="Back to top"
              className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[var(--text)] transition hover:border-violet-400"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
