import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EASE_PREMIUM, splitWordVariant } from '../lib/animations';
import { MagneticButton } from '../components/MagneticButton';

const Hero3DBackground = lazy(() => import('../components/Hero3DBackground'));

export function Hero() {
  const prefersReduced = useReducedMotion();
  const { profile, about, contacts } = PORTFOLIO_DATA;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [prefersReduced, profile.rotatingRoles.length]);

  const nameWords = profile.name.split(' ');
  const heroStats = about.highlights.slice(0, 3);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <Suspense
        fallback={
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-violet-600/20 blur-[110px]" />
            <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
          </div>
        }
      >
        <Hero3DBackground />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left column: split-text headline, rotating role, CTAs, factual stats */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-violet-500/35 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span>{profile.availability}</span>
          </motion.div>

          <p className="mb-2 font-mono text-sm text-[var(--text-muted)]">Hi, I am</p>

          <h1
            id="hero-title"
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.5rem]"
          >
            {nameWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                custom={idx}
                variants={splitWordVariant}
                initial={prefersReduced ? 'visible' : 'hidden'}
                animate="visible"
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Rotating role display */}
          <div className="mt-3 h-9 overflow-hidden sm:h-11" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={profile.rotatingRoles[roleIndex]}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text font-display text-xl font-bold text-transparent sm:text-3xl"
              >
                {profile.rotatingRoles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EASE_PREMIUM }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          >
            {profile.headline}
          </motion.p>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: EASE_PREMIUM }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:border-violet-400/60 hover:text-[var(--text)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={contacts.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:border-violet-400/60 hover:text-[var(--text)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${contacts.email}`}
              aria-label="Send email"
              className="glass-panel inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-muted)] transition hover:border-violet-400/60 hover:text-[var(--text)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Magnetic CTA buttons (Explore Work + Download CV, no Hire Me) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: EASE_PREMIUM }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-violet transition hover:brightness-110"
              >
                <span>Explore Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={profile.resumePath}
                download="Apurva_Rajiv_Shinde_Resume.pdf"
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-violet-400/60"
              >
                <Download className="h-4 w-4" />
                <span>Download CV</span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Factual Stats Bar inspired by reference layout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: EASE_PREMIUM }}
            className="glass-panel mt-9 grid grid-cols-3 divide-x divide-[var(--border)] rounded-2xl p-4 sm:max-w-lg"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="px-3 first:pl-1 last:pr-1">
                <p className="font-display text-xl font-bold text-violet-400 sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column: Framed portrait inside glowing orbital halo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_PREMIUM }}
          className="relative mx-auto flex w-full max-w-[360px] flex-col items-center"
        >
          <div className="relative aspect-square w-full max-w-[330px]">
            <div
              className="absolute -inset-3 rounded-full bg-gradient-to-tr from-violet-600/30 via-fuchsia-500/15 to-cyan-400/25 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-violet-400/35 bg-[var(--surface-solid)] p-2 shadow-glass">
              <img
                src={profile.avatarPath}
                alt={profile.name}
                width={330}
                height={330}
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
          </div>

          <div className="glass-panel -mt-6 relative z-10 w-full rounded-2xl px-4 py-3 text-xs shadow-glass">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[var(--text-subtle)]">Location</span>
              <span className="font-medium text-[var(--text)]">{profile.location}</span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-1.5">
              <span className="font-mono text-[var(--text-subtle)]">Core Stack</span>
              <span className="font-medium text-violet-300">Python · Flask · FastAPI · MySQL</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] transition hover:text-violet-400 sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>
    </section>
  );
}
