import { Code2, Cpu, Layers, Sparkles } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { MagneticText } from './MagneticText'

const areas = [
  'Machine Learning',
  'Computer Vision',
  'Deep Learning',
  'Large Language Models',
  'Generative AI',
  'Backend APIs'
]

export const AboutSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(168,85,247,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_0.9fr] lg:items-start">
          <FadeIn>
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/85 p-10 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.85)]">
              <div className="flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-violet-300">
                <Sparkles className="h-4 w-4" />
                <span>Who I am</span>
              </div>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">
                <MagneticText>A product-minded engineer building reliable AI systems.</MagneticText>
              </h2>
              <p className="text-base leading-8 text-slate-300 sm:text-lg">
                I design and ship solutions that merge research-grade AI with polished applications. My work focuses on healthcare imaging, predictive modeling, intelligent assistants, and high-impact automation pipelines.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-400">What I build</p>
                  <p className="mt-3 text-xl font-semibold text-white">Scalable AI products with clean system architecture.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Current interests</p>
                  <p className="mt-3 text-xl font-semibold text-white">LLM tooling, vision transformers, multimodal agents, and secure ML APIs.</p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-900/90 p-6 text-slate-300 border border-white/10">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Career goal</p>
                <p className="mt-3 text-base leading-7">
                  Join a research-driven engineering team building next-generation AI products that solve real-world problems with robustness, performance, and user trust.
                </p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                  <div className="flex items-center gap-3 text-violet-300">
                    <Code2 className="h-5 w-5" />
                    <span className="text-sm uppercase tracking-[0.18em] text-slate-400">Modern Engineering</span>
                  </div>
                  <p className="mt-4 text-lg font-semibold text-white">Production-ready systems</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Modular code, strong typing, CI friendly patterns, and performance-first frontends.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-6">
                  <div className="flex items-center gap-3 text-cyan-300">
                    <Cpu className="h-5 w-5" />
                    <span className="text-sm uppercase tracking-[0.18em] text-slate-400">AI Systems</span>
                  </div>
                  <p className="mt-4 text-lg font-semibold text-white">Research-driven modeling</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Strong ML foundations backed by applied research in vision, audio, and language understanding.
                  </p>
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.7)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Focus areas</p>
                    <h3 className="mt-2 text-3xl font-semibold text-white">Core competencies</h3>
                  </div>
                  <div className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.18em] text-slate-300">Experienced</div>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {areas.map((area) => (
                    <div key={area} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                      <div className="flex items-center gap-3 text-slate-300">
                        <Layers className="h-4 w-4 text-violet-300" />
                        <span className="text-sm font-semibold text-white">{area}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
