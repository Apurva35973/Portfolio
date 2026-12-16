import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { fadeUp, slideFromSide } from '../lib/animations';

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.78', 'end 0.6'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <section id="experience" aria-labelledby="experience-heading" className="overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
            03 / Journey
          </p>
          <h2 id="experience-heading" className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Experience &amp; Education
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Background track + scroll-drawn progress line */}
          <div
            className="absolute bottom-2 left-2 top-2 w-[2px] rounded-full bg-[var(--border)] sm:left-3"
            aria-hidden="true"
          />
          <motion.div
            style={prefersReduced ? undefined : { scaleY }}
            className="absolute bottom-2 left-2 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-violet-500 via-fuchsia-500 to-cyan-400 sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {/* Internship Experience */}
            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <motion.article
                key={`${exp.organization}-${idx}`}
                variants={slideFromSide('left')}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="glass-panel relative rounded-2xl p-6"
              >
                <span
                  className="absolute -left-[25px] top-6 grid h-6 w-6 place-items-center rounded-full border border-violet-400/60 bg-[var(--bg)] text-violet-400 sm:-left-[37px]"
                  aria-hidden="true"
                >
                  <Briefcase className="h-3 w-3" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold">{exp.role}</h3>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-3 py-1 font-mono text-xs text-violet-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              </motion.article>
            ))}

            {/* Education Items */}
            {PORTFOLIO_DATA.education.map((edu, idx) => (
              <motion.article
                key={edu.degree}
                variants={slideFromSide(idx % 2 === 0 ? 'right' : 'left')}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="glass-panel relative rounded-2xl p-6"
              >
                <span
                  className="absolute -left-[25px] top-6 grid h-6 w-6 place-items-center rounded-full border border-cyan-400/50 bg-[var(--bg)] text-cyan-400 sm:-left-[37px]"
                  aria-hidden="true"
                >
                  <GraduationCap className="h-3 w-3" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold">{edu.degree}</h3>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">{edu.institution}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-400">
                      {edu.score}
                    </span>
                    <span className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                      {edu.period}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
