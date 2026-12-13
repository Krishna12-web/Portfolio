import { Code2, Cpu, Database, Layers, Server, Terminal } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { MagneticText } from './MagneticText'

const skillGroups = [
  {
    title: 'Programming',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript'],
    icon: Code2,
    tone: 'text-violet-300'
  },
  {
    title: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind', 'Framer Motion'],
    icon: Terminal,
    tone: 'text-sky-300'
  },
  {
    title: 'Backend',
    items: ['FastAPI', 'Flask', 'Node', 'Express'],
    icon: Server,
    tone: 'text-emerald-300'
  },
  {
    title: 'AI',
    items: ['PyTorch', 'TensorFlow', 'OpenCV', 'DeepFace'],
    icon: Cpu,
    tone: 'text-fuchsia-300'
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'Postgres', 'Firebase', 'Supabase'],
    icon: Database,
    tone: 'text-amber-300'
  },
  {
    title: 'Tools',
    items: ['Git', 'Docker', 'GitHub', 'Vercel', 'Google Cloud'],
    icon: Layers,
    tone: 'text-slate-300'
  }
]

export const SkillsSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.14),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(14,165,233,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Skill stack</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              <MagneticText>Structured expertise for AI products.</MagneticText>
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
              A clean, organized skill stack built for systems engineering, model development, and production-grade architecture.
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map(({ title, items, icon: Icon, tone }) => (
            <FadeIn key={title} delay={0.05}>
              <article className="group rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.7)] transition hover:-translate-y-1 hover:border-violet-400/20">
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 border border-white/10 ${tone}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-400">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-600 ring-1 ring-white/10" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
