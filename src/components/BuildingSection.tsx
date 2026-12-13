import { Clock3, Layers, Map } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { MagneticText } from './MagneticText'

const roadmap = [
  { title: 'AI Research', description: 'Formalizing new techniques for multimodal understanding and explainability.', icon: Layers },
  { title: 'Learning Roadmap', description: 'Advanced LLM architectures, generative models, and distributed training.', icon: Clock3 },
  { title: 'Upcoming Hackathons', description: 'Preparing prototype entries for AI product competitions and campus showcases.', icon: Map }
]

export const BuildingSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(14,165,233,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Currently Building</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              <MagneticText>Roadmap, research, and forward motion.</MagneticText>
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
              A current view of active research, learning goals, and product features that are shaping the next stage of my portfolio.
            </p>
          </div>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-3">
          {roadmap.map((item, index) => {
            const Icon = item.icon
            return (
              <FadeIn key={item.title} delay={index * 0.05}>
                <article className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-[0_25px_80px_-55px_rgba(0,0,0,0.7)] transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/95">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-400">{item.description}</p>
                </article>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
