import { useEffect, useState } from 'react'
import { GitBranch, Sparkles, Star } from 'lucide-react'
import { MagneticText } from './MagneticText'

interface Repo {
  name: string
  description: string
  html_url: string
  stargazers_count: number
  language: string | null
}

const fallbackRepos: Repo[] = [
  {
    name: 'NeuroVessel-AI',
    description: 'Healthcare imaging pipeline for neurovascular segmentation.',
    html_url: '#',
    stargazers_count: 96,
    language: 'Python'
  },
  {
    name: 'GuardianLens',
    description: 'AI-powered intelligent surveillance and safety monitoring system.',
    html_url: '#',
    stargazers_count: 72,
    language: 'Python'
  },
  {
    name: 'Emotional-Companion-AI',
    description: 'Multimodal empathetic agent for voice and facial emotion recognition.',
    html_url: '#',
    stargazers_count: 48,
    language: 'Python'
  }
]

export const GitHubSection = () => {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.github.com/users/Krishna12-web/repos?per_page=100')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const parsed = data
            .filter((repo) => !repo.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 4)
            .map((repo) => ({
              name: repo.name,
              description: repo.description || 'No description provided.',
              html_url: repo.html_url,
              stargazers_count: repo.stargazers_count,
              language: repo.language
            }))
          setRepos(parsed)
        } else {
          setRepos(fallbackRepos)
        }
      })
      .catch(() => setRepos(fallbackRepos))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#040712] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(168,85,247,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-400">GitHub</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
            <MagneticText>Engineering work and open source impact.</MagneticText>
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
            Public contributions, repositories, and selected engineering outcomes demonstrating thoughtful AI product development.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-4">
          <article className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 text-slate-300 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.65)]">
            <div className="flex items-center gap-3 text-violet-300">
              <GitBranch className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Public profile</p>
            </div>
            <p className="mt-5 text-3xl font-semibold text-white">Open Source</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">Active GitHub contributor and builder of AI utilities, prototypes, and adaptive web experiences.</p>
          </article>
          <article className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 text-slate-300 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.65)]">
            <div className="flex items-center gap-3 text-cyan-300">
              <Sparkles className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Highlights</p>
            </div>
            <p className="mt-5 text-3xl font-semibold text-white">Pinned projects</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">Showcasing AI systems, dashboard tooling, and clean architecture demos.</p>
          </article>
          <article className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 text-slate-300 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.65)]">
            <div className="flex items-center gap-3 text-amber-300">
              <Star className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Top repos</p>
            </div>
            <p className="mt-5 text-3xl font-semibold text-white">Stars</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">High-quality repositories with reusable AI components and modern deployment patterns.</p>
          </article>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {(loading ? fallbackRepos : repos).map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 text-slate-300 transition hover:border-violet-400/25 hover:bg-slate-900/95"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-xl font-semibold text-white">{repo.name}</p>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.18em] text-slate-300">
                  <Star className="h-3.5 w-3.5 text-amber-300" /> {repo.stargazers_count}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">{repo.description}</p>
              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-slate-500">{repo.language || 'Unknown'}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
