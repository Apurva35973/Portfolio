import { motion } from 'framer-motion';
import { Brain, Code2, Database, Layout, Server, Users, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { fadeUp, staggerContainer } from '../lib/animations';

const ICON_MAP: Record<string, typeof Code2> = {
  code: Code2,
  server: Server,
  layout: Layout,
  database: Database,
  brain: Brain,
  wrench: Wrench,
  users: Users,
};

const ALL_TECH_TAGS = PORTFOLIO_DATA.skills
  .filter((g) => g.category !== 'Soft Skills')
  .flatMap((g) => g.items);

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-[var(--border)] bg-[var(--bg-elevated)]/40 py-20 sm:py-28"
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
            02 / Capabilities
          </p>
          <h2 id="skills-heading" className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Technical Stack &amp; Skills
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Backend-first engineering across Python APIs, relational data modeling, React interfaces, and applied machine learning.
          </p>
        </motion.div>

        {/* Infinite marquee rows (pauses on hover) */}
        <div className="marquee-wrapper mb-12 space-y-3 overflow-hidden" aria-label="Technology marquee">
          <div className="marquee-track gap-3">
            {[...ALL_TECH_TAGS, ...ALL_TECH_TAGS].map((tech, idx) => (
              <span
                key={`row1-${tech}-${idx}`}
                className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-[var(--text)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                {tech}
              </span>
            ))}
          </div>
          <div className="marquee-track marquee-track-reverse gap-3">
            {[...ALL_TECH_TAGS, ...ALL_TECH_TAGS].map((tech, idx) => (
              <span
                key={`row2-${tech}-${idx}`}
                className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-[var(--text-muted)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Categorized Skill Grid with hover glow */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PORTFOLIO_DATA.skills.map((group) => {
            const Icon = ICON_MAP[group.icon] || Code2;
            return (
              <motion.article
                key={group.category}
                variants={fadeUp}
                className="glass-panel group relative overflow-hidden rounded-2xl p-5 transition hover:border-violet-400/50 hover:shadow-violet"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/15 text-violet-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-bold">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-1 text-xs font-medium text-[var(--text)] transition group-hover:border-violet-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
