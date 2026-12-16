import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { PORTFOLIO_DATA, type HighlightItem } from '../data/portfolio';
import { EASE_PREMIUM, fadeUp } from '../lib/animations';

function AnimatedCounter({ item }: { item: HighlightItem }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(item.value);

  useEffect(() => {
    if (!inView || prefersReduced || item.numericValue === undefined) {
      setDisplay(item.value);
      return;
    }

    const target = item.numericValue;
    const decimals = item.decimals ?? 0;
    const suffix = item.suffix ?? '';
    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = (target * eased).toFixed(decimals);
      setDisplay(`${val}${suffix}`);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(item.value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefersReduced, item]);

  return (
    <p ref={ref} className="font-display text-2xl font-bold text-violet-400 sm:text-3xl">
      {display}
    </p>
  );
}

function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
}) {
  const prefersReduced = useReducedMotion();
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={prefersReduced ? undefined : { opacity }} className="mr-1.5 inline-block">
      {word}
    </motion.span>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bioRef,
    offset: ['start 0.88', 'end 0.45'],
  });

  // Subtle tilt on hover for portrait card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 200, damping: 20 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 200, damping: 20 });

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 8);
    tiltY.set(px * 8);
  };

  const handleCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const words = PORTFOLIO_DATA.about.summary.split(' ');

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">01 / Profile</p>
          <h2 id="about-heading" className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Parallax / Tilt Portrait Card */}
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={
              prefersReduced
                ? undefined
                : {
                    rotateX: smoothTiltX,
                    rotateY: smoothTiltY,
                    transformPerspective: 900,
                  }
            }
            className="glass-panel group relative mx-auto w-full max-w-xs overflow-hidden rounded-3xl p-3 shadow-glass"
          >
            <div className="overflow-hidden rounded-2xl">
              <img
                src={PORTFOLIO_DATA.profile.avatarPath}
                alt={`${PORTFOLIO_DATA.profile.name} portrait`}
                width={320}
                height={320}
                loading="lazy"
                className="aspect-square w-full object-cover object-top transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-3 px-1 pb-1">
              <p className="font-display text-base font-bold">{PORTFOLIO_DATA.profile.name}</p>
              <p className="font-mono text-xs text-violet-400">{PORTFOLIO_DATA.profile.role}</p>
            </div>
          </motion.div>

          {/* Word-by-word scroll-revealed bio + factual stat counters */}
          <div className="min-w-0">
            <p
              ref={bioRef}
              className="text-lg leading-relaxed text-[var(--text)] sm:text-xl"
            >
              {words.map((word, i) => {
                const start = i / words.length;
                const end = Math.min(1, start + 2.5 / words.length);
                return (
                  <ScrollWord
                    key={`${word}-${i}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: EASE_PREMIUM }}
              className="mt-8 grid grid-cols-2 gap-4"
            >
              {PORTFOLIO_DATA.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel rounded-2xl p-4 transition hover:border-violet-400/50"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-subtle)]">
                    {item.label}
                  </p>
                  <div className="mt-1">
                    <AnimatedCounter item={item} />
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{item.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
