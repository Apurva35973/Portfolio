import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { fadeUp, staggerContainer } from '../lib/animations';

export function Certifications() {
  if (!PORTFOLIO_DATA.certifications.length) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
            06 / Recognition
          </p>
          <h2 id="certifications-heading" className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Awards, Publications &amp; Certifications
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PORTFOLIO_DATA.certifications.map((cert) => (
            <motion.article
              key={cert.title}
              variants={fadeUp}
              className="glass-panel flex flex-col justify-between rounded-2xl p-5 transition hover:border-violet-400/50"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/35 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[11px] uppercase text-violet-300">
                    <Award className="h-3 w-3" />
                    {cert.type}
                  </span>
                  {cert.date && (
                    <span className="font-mono text-xs text-[var(--text-subtle)]">
                      {cert.date}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold leading-snug text-[var(--text)]">
                  {cert.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                {cert.issuer}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
