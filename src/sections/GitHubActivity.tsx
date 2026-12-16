import { motion } from 'framer-motion';
import { ExternalLink, GitFork, Github, Star } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { useGitHub } from '../hooks/useGitHub';
import { EASE_PREMIUM, fadeUp, staggerContainer } from '../lib/animations';

export function GitHubActivity() {
  const gh = useGitHub(PORTFOLIO_DATA.profile.githubUsername);

  return (
    <section id="github" aria-labelledby="github-heading" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
              05 / Open Source
            </p>
            <h2 id="github-heading" className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              GitHub Activity
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Live repositories and language distribution from{' '}
              <a
                href={PORTFOLIO_DATA.contacts.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-400 underline underline-offset-4 hover:text-cyan-400"
              >
                @{PORTFOLIO_DATA.profile.githubUsername}
              </a>
              .
            </p>
          </div>
        </motion.div>

        {gh.loading ? (
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div key={idx} className="glass-panel h-24 animate-pulse rounded-2xl p-5" />
            ))}
          </div>
        ) : gh.error ? (
          <div className="glass-panel rounded-2xl border-dashed p-6 text-sm text-[var(--text-muted)]">
            <p>Live GitHub stats are temporarily unavailable ({gh.error}).</p>
            <a
              href={PORTFOLIO_DATA.contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-semibold text-violet-400 underline underline-offset-4"
            >
              <Github className="h-4 w-4" />
              <span>View @{PORTFOLIO_DATA.profile.githubUsername} on GitHub</span>
            </a>
          </div>
        ) : (
          <>
            {/* Live Stats + Animated Language Breakdown */}
            <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
              <div className="grid min-w-0 grid-cols-3 gap-2.5 sm:gap-3">
                <div className="glass-panel min-w-0 rounded-2xl p-3 sm:p-4">
                  <p className="font-display text-xl font-bold text-violet-400 sm:text-2xl">
                    {gh.publicRepos}
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)] sm:text-xs">Public Repos</p>
                </div>
                <div className="glass-panel min-w-0 rounded-2xl p-3 sm:p-4">
                  <p className="font-display text-xl font-bold text-cyan-400 sm:text-2xl">
                    {gh.totalStars}
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)] sm:text-xs">Total Stars</p>
                </div>
                <div className="glass-panel min-w-0 rounded-2xl p-3 sm:p-4">
                  <p className="font-display text-xl font-bold sm:text-2xl">{gh.followers}</p>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)] sm:text-xs">Followers</p>
                </div>
              </div>

              <div className="glass-panel min-w-0 rounded-2xl p-5">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--text-subtle)]">
                  Repository Language Breakdown
                </p>
                <div className="space-y-2.5">
                  {gh.languages.map((lang, idx) => (
                    <div key={lang.language}>
                      <div className="mb-1 flex justify-between font-mono text-xs">
                        <span>{lang.language}</span>
                        <span className="text-[var(--text-muted)]">
                          {lang.count} {lang.count === 1 ? 'repo' : 'repos'} ({lang.percent}%)
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: lang.percent / 100 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.7,
                            delay: idx * 0.08,
                            ease: EASE_PREMIUM,
                          }}
                          className="h-full origin-left rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Repo Cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {gh.repos.map((repo) => (
                <motion.a
                  key={repo.id}
                  variants={fadeUp}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-1 hover:border-violet-400/50"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate font-mono text-sm font-semibold text-violet-400">
                        {repo.name}
                      </h3>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)] transition group-hover:text-violet-400" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {repo.description || 'Repository source code and documentation on GitHub.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 font-mono text-xs text-[var(--text-subtle)]">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks_count}
                    </span>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
