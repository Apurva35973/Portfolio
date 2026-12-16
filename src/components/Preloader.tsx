import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EASE_PREMIUM } from '../lib/animations';

const SESSION_KEY = 'portfolio-preloader-seen';

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });
  const [count, setCount] = useState(0);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      dismiss();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    const timer = window.setTimeout(dismiss, 1450);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: EASE_PREMIUM }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080d] px-6 text-slate-100"
          role="dialog"
          aria-label="Portfolio intro loading screen"
        >
          <div className="flex flex-col items-center gap-5 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/40 bg-gradient-to-br from-violet-600/30 to-cyan-500/20 font-display text-2xl font-bold tracking-tight shadow-violet"
            >
              {PORTFOLIO_DATA.profile.initials}
            </motion.div>

            <div>
              <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                {PORTFOLIO_DATA.profile.name}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-violet-400">
                {PORTFOLIO_DATA.profile.role}
              </p>
            </div>

            <div className="w-52">
              <div className="mb-2 flex justify-between font-mono text-xs text-slate-400">
                <span>Initializing</span>
                <span>{count}%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full origin-left bg-gradient-to-r from-violet-500 to-cyan-400 transition-transform duration-75"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="mt-2 rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs text-slate-300 transition hover:border-violet-400 hover:text-white"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
