import { ArrowRight, Download, GitBranch, Link2, Mail, Sparkles } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MagneticText } from './MagneticText'

interface HomeSectionProps {
  onNavigate: (event?: React.MouseEvent<HTMLElement>) => void
}

const stats = [
  { value: '6+', label: 'AI Projects' },
  { value: '2+', label: 'Leadership Roles' },
  { value: 'Hackathon', label: 'Finalist' },
  { value: 'AI Research', label: 'Public Work' }
]

const roles = [
  'AI Engineer',
  'Machine Learning Developer',
  'Computer Vision Specialist',
  'Generative AI Builder'
]

export const HomeSection = ({ onNavigate }: HomeSectionProps) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative overflow-hidden bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.18),transparent_38%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.08),transparent_30%)] pointer-events-none" />
      <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8 lg:max-w-xl lg:justify-self-start">
            <FadeIn>
              <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-[0.24em] text-violet-300">
                <Sparkles className="h-4 w-4 text-violet-300" />
                AI Engineer & Product Builder
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                <MagneticText maxShift={6} maxRotate={7}>Krishna </MagneticText>
                <MagneticText
                  maxShift={6}
                  maxRotate={7}
                  charClassName="text-transparent bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text"
                >
                  Saini
                </MagneticText>
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center gap-y-1 sm:gap-x-2.5 text-xlc leading-8 text-slate-300 sm:text-2xl">
                <span className="text-slate-400">Building as an</span>
                <span className="relative inline-block h-9 min-w-[280px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentRoleIndex}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                      className="absolute left-0 top-0 whitespace-nowrap text-transparent bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text font-bold"
                    >
                      {roles[currentRoleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Computer Science undergraduate building intelligent systems across healthcare, finance, computer vision, and large language models. Passionate about solving real-world problems through AI with production-ready software and research-driven design.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
                {stats.map((item) => (
                  <article
                    key={item.label}
                    className="min-h-[140px] sm:min-h-[160px] lg:min-h-[140px] xl:min-h-[165px] flex flex-col justify-between rounded-3xl border border-white/8 bg-white/6 px-6 py-6 sm:px-8 sm:py-8 lg:px-6 lg:py-6 xl:px-8 xl:py-8 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:border-violet-400/20"
                  >
                    <p className="text-2xl sm:text-3xl lg:text-2xl xl:text-3xl font-semibold tracking-tight text-white">{item.value}</p>
                    <p className="mt-4 text-xs sm:text-sm lg:text-xs xl:text-sm uppercase tracking-[0.18em] text-slate-400 leading-6 break-words">{item.label}</p>
                  </article>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={(e) => onNavigate(e)}
                  className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="/resume.pdf"
                  download="Krishna_Saini_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-violet-300/40 hover:bg-white/10"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <div className="flex flex-wrap gap-3 pt-4 text-sm text-slate-400">
                <a
                  href="https://github.com/Krishna12-web"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  <GitBranch className="mr-2 inline-block h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/krishna-saini-tech/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  <Link2 className="mr-2 inline-block h-4 w-4" /> LinkedIn
                </a>
                <a
                  href="mailto:ksainiconnect@gmail.com"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  <Mail className="mr-2 inline-block h-4 w-4" /> Contact Me
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="w-full lg:max-w-[460px] lg:justify-self-end mt-12 lg:mt-0">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.18),transparent_24%)]" />
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="rounded-3xl bg-slate-900/90 p-5 border border-white/10">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Featured case study</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">NeuroVessel AI</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-400">Healthcare AI model for neurovascular image analysis with real-time insights for clinical research.</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-900/90 p-5 border border-white/10">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Impact</p>
                      <p className="mt-3 text-2xl font-semibold text-white">85%</p>
                      <p className="mt-2 text-sm text-slate-400">improvement in segmentation quality</p>
                    </div>
                    <div className="rounded-3xl bg-slate-900/90 p-5 border border-white/10">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Stack</p>
                      <p className="mt-3 text-sm text-slate-200">Python, PyTorch, OpenCV, FastAPI, Google Cloud</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-slate-900/80 p-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between text-slate-400">
                    <span>Live system</span>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.18em]">In progress</span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full w-4/5 rounded-full bg-violet-400" />
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Infinite scrolling marquee text band */}
      <div className="relative w-full border-t border-b border-white/5 bg-slate-950/20 py-5 backdrop-blur-sm mt-16 overflow-hidden select-none hover-pause">
        <div className="flex w-full overflow-hidden gap-12">
          <div className="animate-marquee whitespace-nowrap flex gap-12 items-center text-xs sm:text-sm font-semibold tracking-[0.25em] text-violet-300/40 uppercase">
            <span>Machine Learning</span>
            <span>•</span>
            <span>Computer Vision</span>
            <span>•</span>
            <span>Generative AI</span>
            <span>•</span>
            <span>Neural Networks</span>
            <span>•</span>
            <span>Deep Learning</span>
            <span>•</span>
            <span>LLMs & Agents</span>
            <span>•</span>
            <span>Product Engineering</span>
            <span>•</span>
            <span>Natural Language Processing</span>
            <span>•</span>
            <span>PyTorch & TensorFlow</span>
            <span>•</span>
          </div>
          <div className="animate-marquee whitespace-nowrap flex gap-12 items-center text-xs sm:text-sm font-semibold tracking-[0.25em] text-violet-300/40 uppercase" aria-hidden="true">
            <span>Machine Learning</span>
            <span>•</span>
            <span>Computer Vision</span>
            <span>•</span>
            <span>Generative AI</span>
            <span>•</span>
            <span>Neural Networks</span>
            <span>•</span>
            <span>Deep Learning</span>
            <span>•</span>
            <span>LLMs & Agents</span>
            <span>•</span>
            <span>Product Engineering</span>
            <span>•</span>
            <span>Natural Language Processing</span>
            <span>•</span>
            <span>PyTorch & TensorFlow</span>
            <span>•</span>
          </div>
        </div>
      </div>
    </section>
  )
}
