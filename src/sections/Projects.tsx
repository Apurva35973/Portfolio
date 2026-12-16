import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { EASE_PREMIUM, fadeUp, modalBackdrop } from '../lib/animations';

const FILTER_TABS = ['All', 'Full-Stack', 'AI / ML', 'Python', 'React'] as const;

function matchesFilter(project: ProjectItem, filter: string): boolean {
  if (filter === 'All') return true;
  const cat = project.category.toLowerCase();
  const stack = project.stack.join(' ').toLowerCase();
  if (filter === 'Full-Stack') return cat.includes('full-stack');
  if (filter === 'AI / ML') return cat.includes('ai');
  if (filter === 'Python') return stack.includes('python');
  if (filter === 'React') return stack.includes('react');
  return true;
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springX = useSpring(rotX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotY, { stiffness: 220, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: xPct, y: yPct, active: true });

    if (!prefersReduced) {
      rotX.set(-((yPct - 50) / 50) * 5);
      rotY.set(((xPct - 50) / 50) * 5);
    }
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.article
      layout
      layoutId={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
      style={
        prefersReduced
          ? undefined
          : {
            rotateX: springX,
            rotateY: springY,
            transformPerspective: 1000,
          }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-panel group relative flex flex-col overflow-hidden rounded-3xl transition-colors hover:border-violet-400/50"
    >
      {/* Cursor-following spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(139, 92, 246, 0.16), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative aspect-video overflow-hidden border-b border-[var(--border)] bg-[#080a11]">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={800}
          height={450}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-violet-400">
          {project.category}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug">
          {project.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-violet-400">
              +{project.stack.length - 6}
            </span>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-medium transition hover:border-violet-400"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              title={project.todo || 'Live link pending'}
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs text-[var(--text-subtle)] opacity-60"
            >
              Live (Pending)
            </span>
          )}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs font-medium transition hover:border-violet-400"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              title={project.todo || 'Repository link pending'}
              className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 py-2 text-xs text-[var(--text-subtle)] opacity-60"
            >
              GitHub (Pending)
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(
    () => PORTFOLIO_DATA.projects.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter]
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-y border-[var(--border)] bg-[var(--bg-elevated)]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-8"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
            04 / Featured Work
          </p>
          <h2 id="projects-heading" className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Backend-driven applications and multimodal AI systems built with Python, Flask, FastAPI, MySQL, and React.
          </p>
        </motion.div>

        {/* Filter Tabs with shared layoutId indicator */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition ${isActive
                  ? 'text-white'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 shadow-violet"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Shared-element Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-glass"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-violet-400">
                    {selectedProject.category}
                  </p>
                  <h3 id="modal-project-title" className="mt-1 font-display text-2xl font-bold">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="grid h-9 w-9 place-items-center rounded-xl border border-[var(--border)] transition hover:border-violet-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border)]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  width={800}
                  height={450}
                  className="aspect-video w-full object-cover"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {selectedProject.summary}
              </p>
              {typeof selectedProject.details === 'string' ? (
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text)]">
                  {selectedProject.details}
                </p>
              ) : (
                <div className="mt-5 space-y-5 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--text-muted)]">
                  <div>
                    <h4 className="font-display text-base font-semibold text-[var(--text)]">
                      Project Overview
                    </h4>
                    <p className="mt-1.5">{selectedProject.details.overview}</p>
                  </div>

                  <div>
                    <h4 className="font-display text-base font-semibold text-[var(--text)]">
                      Key Features
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-violet-400">
                      {selectedProject.details.features.map((item, idx) => (
                        <li key={idx}>
                          <span className="font-semibold text-[var(--text)]">{item.label}:</span>{' '}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-base font-semibold text-[var(--text)]">
                      Technical Implementation
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-violet-400">
                      {selectedProject.details.implementation.map((item, idx) => (
                        <li key={idx}>
                          <span className="font-semibold text-[var(--text)]">{item.label}:</span>{' '}
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-base font-semibold text-[var(--text)]">
                      My Contribution
                    </h4>
                    <p className="mt-1.5">{selectedProject.details.contribution}</p>
                  </div>
                </div>
              )}


              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)]/70 px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
