import { useEffect, useState } from 'react';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
}

export interface LanguageStat {
  language: string;
  count: number;
  percent: number;
}

export interface GitHubState {
  loading: boolean;
  error: string | null;
  publicRepos: number;
  totalStars: number;
  followers: number;
  languages: LanguageStat[];
  repos: GitHubRepo[];
}

export function useGitHub(username: string): GitHubState {
  const [state, setState] = useState<GitHubState>({
    loading: true,
    error: null,
    publicRepos: 0,
    totalStars: 0,
    followers: 0,
    languages: [],
    repos: [],
  });

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    async function load() {
      try {
        const userSlug = encodeURIComponent(username);
        const headers = { Accept: 'application/vnd.github+json' };
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${userSlug}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${userSlug}/repos?sort=updated&per_page=100`,
            { headers, signal: controller.signal }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          const status = !profileRes.ok ? profileRes.status : reposRes.status;
          throw new Error(
            status === 403 ? 'GitHub API rate limit reached' : `GitHub HTTP ${status}`
          );
        }

        const profile = await profileRes.json();
        const rawRepos: GitHubRepo[] = await reposRes.json();
        const ownRepos = Array.isArray(rawRepos)
          ? rawRepos.filter((r) => !r.fork)
          : [];

        const totalStars = ownRepos.reduce(
          (sum, repo) => sum + (repo.stargazers_count || 0),
          0
        );

        const langMap = new Map<string, number>();
        for (const repo of ownRepos) {
          if (repo.language) {
            langMap.set(repo.language, (langMap.get(repo.language) || 0) + 1);
          }
        }
        const totalLangRepos = [...langMap.values()].reduce((a, b) => a + b, 0) || 1;
        const languages: LanguageStat[] = [...langMap.entries()]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([language, count]) => ({
            language,
            count,
            percent: Math.round((count / totalLangRepos) * 100),
          }));

        const featuredRepos = [...ownRepos]
          .sort((a, b) => {
            if (b.stargazers_count !== a.stargazers_count) {
              return b.stargazers_count - a.stargazers_count;
            }
            return (
              new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
            );
          })
          .slice(0, 6);

        setState({
          loading: false,
          error: null,
          publicRepos: profile.public_repos ?? ownRepos.length,
          totalStars,
          followers: profile.followers ?? 0,
          languages,
          repos: featuredRepos,
        });
      } catch (err) {
        const message =
          err instanceof Error && err.name === 'AbortError'
            ? 'Request timed out'
            : err instanceof Error
              ? err.message
              : 'Network unavailable';
        setState((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }));
      } finally {
        clearTimeout(timer);
      }
    }

    load();
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [username]);

  return state;
}
