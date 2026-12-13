import { BookOpen, Sparkles } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { MagneticText } from './MagneticText'

const posts = [
  { title: 'How I Built NeuroVessel AI', tagline: 'Healthcare imaging, segmentation, and production model delivery.' },
  { title: 'Understanding Computer Vision', tagline: 'Key concepts that power modern AI perception systems.' },
  { title: 'Prompt Engineering Guide', tagline: 'Building reliable prompts for Gemini and large language models.' },
  { title: 'Building AI Apps with Gemini', tagline: 'Design patterns for scalable multimodal AI products.' }
]

export const BlogSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.14),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(236,72,153,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Blog</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              <MagneticText>Technical writing with practical insights.</MagneticText>
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
              Strong engineering stories and AI lessons that explain how systems are built, validated, and deployed.
            </p>
          </div>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post, index) => (
            <FadeIn key={post.title} delay={index * 0.06}>
              <article className="group rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 transition hover:-translate-y-1 hover:border-violet-400/20 hover:bg-slate-900/95">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-300">
                  <Sparkles className="h-4 w-4 text-violet-300" /> Technical blog
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">{post.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-400">{post.tagline}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-violet-300">
                  <BookOpen className="h-4 w-4" />
                  Read post
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
