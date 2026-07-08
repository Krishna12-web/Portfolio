from pathlib import Path

root = Path(__file__).resolve().parent.parent
files = {
    'src/App.tsx': """import { useEffect, useRef, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { BlogSection } from './components/BlogSection'
import { BuildingSection } from './components/BuildingSection'
import { ContactSection } from './components/ContactSection'
import { FooterSection } from './components/FooterSection'
import { GitHubSection } from './components/GitHubSection'
import { HomeSection } from './components/HomeSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { TimelineSection } from './components/TimelineSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { CanvasPortrait } from './components/CanvasPortrait'
import { Github, Linkedin, Menu, Sparkles, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
] as const

type SectionId = (typeof NAV_ITEMS)[number]['id']

function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [scrollProgress, setScrollProgress] = useState<number>(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({} as Record<SectionId, HTMLElement | null>)
  const rafRef = useRef<number | null>(null)

  const setSectionRef = (id: SectionId) => (element: HTMLElement | null) => {
    sectionRefs.current[id] = element
  }

  const scrollToSection = (id: SectionId) => {
    const section = sectionRefs.current[id]
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveSection(id)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const viewHeight = window.innerHeight
      const maxScroll = docHeight - viewHeight
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0)

      let currentSection: SectionId = 'home'
      NAV_ITEMS.forEach((item) => {
        const section = sectionRefs.current[item.id]
        if (section) {
          const top = section.getBoundingClientRect().top
          if (top <= 120) {
            currentSection = item.id
          }
        }
      })
      setActiveSection(currentSection)
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    handleScroll()

    const onScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        handleScroll()
        rafRef.current = null
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05070f] text-white">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <CanvasPortrait progress={scrollProgress} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.14),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.08),transparent_24%)] pointer-events-none" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full px-3 py-2 transition hover:bg-white/5"
            onClick={() => scrollToSection('home')}
            aria-label="Go to home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-violet-500/10 text-violet-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-semibold tracking-tight text-white">Krishna.S</span>
          </button>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] transition ${
                  activeSection === item.id
                    ? 'border border-white/15 bg-white/5 text-white'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://github.com/krishna-saini-tech"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/krishna-saini-tech/"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10 md:hidden"
            onClick={() => setMobileMenuOpen((current) => !current)}
            aria-label="Open mobile navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className={`absolute inset-x-0 top-full z-40 origin-top transform transition-all duration-300 md:hidden ${
            mobileMenuOpen ? 'visible scale-y-100 opacity-100' : 'invisible scale-y-0 opacity-0'
          }`}
        >
          <div className="mx-6 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-black/20">
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="rounded-2xl px-4 py-3 text-left text-sm font-semibold text-white/70 transition hover:text-white hover:bg-white/5"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section ref={setSectionRef('home')} id="home">
          <HomeSection onNavigate={() => scrollToSection('projects')} />
        </section>

        <section ref={setSectionRef('about')} id="about">
          <AboutSection />
        </section>

        <section ref={setSectionRef('stack')} id="stack">
          <SkillsSection />
        </section>

        <section ref={setSectionRef('projects')} id="projects">
          <ProjectsSection />
        </section>

        <section id="timeline">
          <TimelineSection />
        </section>

        <section id="achievements">
          <GitHubSection />
        </section>

        <section id="github">
          <BlogSection />
        </section>

        <section id="blog">
          <BuildingSection />
        </section>

        <section id="building">
          <TestimonialsSection />
        </section>

        <section ref={setSectionRef('contact')} id="contact">
          <ContactSection />
        </section>
      </main>

      <FooterSection />
    </div>
  )
}

export default App
""",
    'src/components/HomeSection.tsx': """import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react'
import { FadeIn } from './FadeIn'

interface HomeSectionProps {
  onNavigate: () => void
}

const stats = [
  { value: '6+', label: 'AI Projects' },
  { value: '2+', label: 'Leadership Roles' },
  { value: 'Hackathon', label: 'Finalist' },
  { value: 'AI Research', label: 'Public Work' }
]

export const HomeSection = ({ onNavigate }: HomeSectionProps) => {
  return (
    <section className="relative overflow-hidden bg-[#050b14] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.18),transparent_38%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.08),transparent_30%)] pointer-events-none" />
      <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <FadeIn>
              <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-[0.24em] text-violet-300">
                <Sparkles className="h-4 w-4 text-violet-300" />
                AI Engineer & Product Builder
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Krishna <span className="text-transparent bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300 bg-clip-text">Saini</span>
              </h1>
              <p className="max-w-3xl text-xl leading-8 text-slate-300 sm:text-2xl">
                AI Engineer | Machine Learning | Computer Vision | Generative AI
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Computer Science undergraduate building intelligent systems across healthcare, finance, computer vision, and large language models. Passionate about solving real-world problems through AI with production-ready software and research-driven design.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                  <article key={item.label} className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 shadow-[0_20px_50px_-35px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:border-violet-400/20">
                    <p className="text-3xl font-semibold tracking-tight text-white">{item.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
                  </article>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onNavigate}
                  className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="https://ap.wps.com/cms/module/common/preview/?sid=cbCaelPR7iJNjrEt"
                  target="_blank"
                  rel="noreferrer noopener"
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
                  href="https://github.com/krishna-saini-tech"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  <Github className="mr-2 inline-block h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/krishna-saini-tech/"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  <Linkedin className="mr-2 inline-block h-4 w-4" /> LinkedIn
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

          <FadeIn delay={0.2} className="hidden md:block">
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
    </section>
  )
}
""",
    'src/components/AboutSection.tsx': """import { Code2, Cpu, Layers, Sparkles } from 'lucide-react'
import { FadeIn } from './FadeIn'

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
    <section className="relative overflow-hidden border-t border-white/5 bg-[#05060d] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(168,85,247,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_0.9fr] lg:items-start">
          <FadeIn>
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/85 p-10 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.85)]">
              <div className="flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-violet-300">
                <Sparkles className="h-4 w-4" />
                <span>Who I am</span>
              </div>
              <h2 className="text-4xl font-semibold text-white sm:text-5xl">A product-minded engineer building reliable AI systems.</h2>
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
""",
    'src/components/SkillsSection.tsx': """import { Code2, Cpu, Database, Layers, Server, Terminal } from 'lucide-react'
import { FadeIn } from './FadeIn'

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
    <section className="relative overflow-hidden border-t border-white/5 bg-[#03060f] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.14),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(14,165,233,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Skill stack</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Structured expertise for AI products.</h2>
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
""",
    'src/components/ProjectsSection.tsx': """import { ArrowRight, Rocket, Star } from 'lucide-react'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'NeuroVessel AI',
    description: 'AI platform for neurovascular image analysis that reduces manual segmentation time and improves diagnosis accuracy.',
    problem: 'Manual evaluation of neurovascular scans is expensive, slow, and error-prone.',
    solution: 'Developed end-to-end pipelines for preprocessing, model training, and inference delivering clinical-grade segmentation insights.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Google Cloud']
  },
  {
    title: 'AURA AI Indicator',
    description: 'Generative indicator system for trading signals using market data and LLM-driven analysis.',
    problem: 'Traders need explainable, data-driven signals that adapt to market context.',
    solution: 'Built a hybrid model blending time-series prediction with large language reasoning for actionable alerts.',
    stack: ['Python', 'Pandas', 'TensorFlow', 'Vertex AI', 'Streamlit']
  },
  {
    title: 'Emotional Companion AI',
    description: 'Multimodal companion that understands sentiment from voice, text, and facial cues for empathetic responses.',
    problem: 'Existing assistants feel generic and lack emotional awareness.',
    solution: 'Integrated emotion detection models and memory scaffolding to personalize responses and maintain context.',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI', 'React']
  },
  {
    title: 'Jarvis Assistant',
    description: 'Voice-powered automation assistant with NLP, system control, and intelligent task orchestration.',
    problem: 'Non-technical users need a reliable assistant to automate productivity workflows.',
    solution: 'Built a modular listener-parsing-action system using speech recognition, task planning, and browser automation.',
    stack: ['Python', 'SpeechRecognition', 'NLP', 'Flask', 'UI Automation']
  },
  {
    title: 'Sahayak',
    description: 'AI teaching assistant for hybrid classrooms, supporting adaptive lesson delivery and student feedback.',
    problem: 'Low-resource classrooms lack personalized learning support at scale.',
    solution: 'Created a cloud-native tutor using the Gemini API, Firebase messaging, and real-time analytics.',
    stack: ['Gemini API', 'Firebase', 'React', 'Node', 'Google Cloud']
  },
  {
    title: 'Lunar DEM Research',
    description: 'Computer vision research generating lunar Digital Elevation Models from single-image terrain data.',
    problem: 'Accurate planetary terrain modeling is limited by sparse ground truth and high compute costs.',
    solution: 'Designed neural reconstruction pipelines with geometric priors and synthetic augmentation.',
    stack: ['Python', 'OpenCV', 'PyTorch', 'NumPy', 'Matplotlib']
  }
]

export const ProjectsSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#050712] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),transparent_24%),radial-gradient(circle_at_80%_30%,_rgba(236,72,153,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Projects</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Premium case studies for AI systems.</h2>
          <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
            Real projects built with research-grade modeling, clean architecture, and product-minded engineering.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.75)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-300">
                  <Rocket className="h-4 w-4 text-violet-300" />
                  {project.stack[0]}
                </span>
                <span className="text-xs uppercase tracking-[0.22em] text-slate-500">Case Study</span>
              </div>
              <h3 className="mt-6 text-3xl font-semibold text-white">{project.title}</h3>
              <p className="mt-4 text-slate-400">{project.description}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Problem</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{project.problem}</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Solution</p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{project.solution}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400"
                >
                  Read Case Study
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Live Demo
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
""",
    'src/components/TimelineSection.tsx': """import { PieChart, Star, Trophy } from 'lucide-react'
import { FadeIn } from './FadeIn'

const events = [
  { year: '2026', title: 'Technical Head', org: 'HackLoop', detail: 'Leading product and engineering initiatives for AI-driven competition platform.' },
  { year: '2025', title: 'Google Gemini Ambassador', org: 'Google', detail: 'Represented Gemini on campus while mentoring student AI teams.' },
  { year: '2025', title: 'E-Cell IIT Bombay', org: 'Campus Ambassador', detail: 'Built partnerships and organized technical workshops for founders.' },
  { year: '2024', title: 'Freelance AI Projects', org: 'Independent', detail: 'Delivered AI products and research components for startups and classrooms.' },
  { year: '2024', title: 'B.Tech Computer Science', org: 'IIT', detail: 'Ongoing undergraduate program focused on machine learning and software engineering.' }
]

export const TimelineSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#040610] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(124,58,237,0.1),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Timeline</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Milestones with momentum.</h2>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
              Experiences that demonstrate leadership, technical execution, and a trajectory toward impactful AI engineering.
            </p>
          </div>
        </FadeIn>
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.7)]">
          <div className="absolute left-10 top-8 bottom-8 w-px bg-gradient-to-b from-violet-500 via-transparent to-pink-500" />
          <div className="space-y-12">
            {events.map((event, index) => (
              <FadeIn key={event.year} delay={index * 0.05}>
                <div className="relative flex gap-6 sm:gap-10">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-violet-500/10 text-violet-300">
                      {index === 0 ? <PieChart className="h-5 w-5" /> : index === 1 ? <Star className="h-5 w-5" /> : <Trophy className="h-5 w-5" />}
                    </div>
                    <span className="mt-4 text-sm text-slate-500">{event.year}</span>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-300 shadow-[0_20px_80px_-60px_rgba(0,0,0,0.75)]">
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{event.title}</p>
                    <p className="mt-2 text-lg font-semibold text-white">{event.org}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{event.detail}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
""",
    'src/components/GitHubSection.tsx': """import { useEffect, useState } from 'react'
import { Github, Sparkles, Star } from 'lucide-react'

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
    name: 'Sahayak',
    description: 'Gemini powered classroom assistant with real-time analytics.',
    html_url: '#',
    stargazers_count: 72,
    language: 'JavaScript'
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
    fetch('https://api.github.com/users/krishna-saini-tech/repos?per_page=100')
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
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Engineering work and open source impact.</h2>
          <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
            Public contributions, repositories, and selected engineering outcomes demonstrating thoughtful AI product development.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-4">
          <article className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 text-slate-300 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.65)]">
            <div className="flex items-center gap-3 text-violet-300">
              <Github className="h-5 w-5" />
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
""",
    'src/components/BlogSection.tsx': """import { BookOpen, Sparkles } from 'lucide-react'
import { FadeIn } from './FadeIn'

const posts = [
  { title: 'How I Built NeuroVessel AI', tagline: 'Healthcare imaging, segmentation, and production model delivery.' },
  { title: 'Understanding Computer Vision', tagline: 'Key concepts that power modern AI perception systems.' },
  { title: 'Prompt Engineering Guide', tagline: 'Building reliable prompts for Gemini and large language models.' },
  { title: 'Building AI Apps with Gemini', tagline: 'Design patterns for scalable multimodal AI products.' }
]

export const BlogSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#050611] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.14),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(236,72,153,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Blog</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Technical writing with practical insights.</h2>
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
""",
    'src/components/BuildingSection.tsx': """import { Clock3, Layers, Map } from 'lucide-react'
import { FadeIn } from './FadeIn'

const roadmap = [
  { title: 'AI Research', description: 'Formalizing new techniques for multimodal understanding and explainability.', icon: Layers },
  { title: 'Learning Roadmap', description: 'Advanced LLM architectures, generative models, and distributed training.', icon: Clock3 },
  { title: 'Upcoming Hackathons', description: 'Preparing prototype entries for AI product competitions and campus showcases.', icon: Map }
]

export const BuildingSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#04060f] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(168,85,247,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(14,165,233,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Currently Building</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Roadmap, research, and forward motion.</h2>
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
""",
    'src/components/TestimonialsSection.tsx': """import { MessageCircle, Star } from 'lucide-react'
import { FadeIn } from './FadeIn'

const testimonials = [
  {
    name: 'AI Research Lead',
    role: 'Product Mentor',
    quote: 'Krishna combines research instincts with product rigor, delivering AI solutions that are both elegant and deployable.'
  },
  {
    name: 'Hackathon Judge',
    role: 'Technical Reviewer',
    quote: 'The work is clearly beyond a student project — it shows a strong understanding of model engineering and product thinking.'
  },
  {
    name: 'Startup Founder',
    role: 'Project Partner',
    quote: 'Krishna built a working prototype faster than expected, with a clean API layer and polished UX.'
  }
]

export const TestimonialsSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#050713] py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(59,130,246,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Testimonials</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Trusted by mentors and collaborators.</h2>
            <p className="mt-4 text-base leading-8 text-slate-400 sm:text-lg">
              Early feedback from technical reviewers, mentors, and collaborators who have seen the work in action.
            </p>
          </div>
        </FadeIn>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.07}>
              <article className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-[0_25px_80px_-55px_rgba(0,0,0,0.7)] transition hover:-translate-y-1 hover:border-violet-400/20 hover:bg-slate-900/95">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-300">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <p className="mt-6 text-slate-300 leading-7">“{testimonial.quote}”</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
""",
    'src/components/FooterSection.tsx': """import { Github, Linkedin, Mail, Sparkles } from 'lucide-react'

export const FooterSection = () => {
  return (
    <footer className="border-t border-white/10 bg-[#03060d] py-10 text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-slate-200">
            <Sparkles className="h-4 w-4 text-violet-300" />
            Krishna Saini
          </div>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
            Building AI products and research-grade systems with polished engineering, thoughtful UX, and performance-first architecture.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:ksainiconnect@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
          <a
            href="https://github.com/krishna-saini-tech"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/krishna-saini-tech/"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
""",
    'index.html': """<!doctype html>
<html lang=\"en\">
  <head>
    <meta charset=\"UTF-8\" />
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />
    <meta name=\"description\" content=\"Krishna Saini is an AI Engineer building production-grade machine learning systems, generative AI products, and computer vision applications.\" />
    <meta name=\"keywords\" content=\"AI Engineer, Machine Learning, Computer Vision, Generative AI, Python, React, TensorFlow, PyTorch\" />
    <meta name=\"author\" content=\"Krishna Saini\" />
    <meta property=\"og:title\" content=\"Krishna Saini | AI Engineer\" />
    <meta property=\"og:description\" content=\"AI Engineer building production-ready AI products in healthcare, finance, computer vision, and generative AI.\" />
    <meta property=\"og:type\" content=\"website\" />
    <meta property=\"og:url\" content=\"https://your-portfolio-url.com\" />
    <meta property=\"og:image\" content=\"/favicon.svg\" />
    <meta name=\"twitter:card\" content=\"summary_large_image\" />
    <meta name=\"twitter:title\" content=\"Krishna Saini | AI Engineer\" />
    <meta name=\"twitter:description\" content=\"AI Engineer building production-ready AI products in healthcare, finance, computer vision, and generative AI.\" />
    <meta name=\"twitter:image\" content=\"/favicon.svg\" />
    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/favicon.svg\" />
    <title>Krishna Saini — AI Engineer</title>
  </head>
  <body>
    <div id=\"root\"></div>
    <script type=\"module\" src=\"/src/main.tsx\"></script>
  </body>
</html>
""",
    'public/robots.txt': "User-agent: *\nAllow: /\nSitemap: /sitemap.xml\n",
    'public/sitemap.xml': """<?xml version=\"1.0\" encoding=\"UTF-8\"?>
<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">
  <url>
    <loc>https://your-portfolio-url.com/</loc>
  </url>
  <url>
    <loc>https://your-portfolio-url.com/#about</loc>
  </url>
  <url>
    <loc>https://your-portfolio-url.com/#projects</loc>
  </url>
  <url>
    <loc>https://your-portfolio-url.com/#contact</loc>
  </url>
</urlset>
"""
}

for relative_path, content in files.items():
    path = root / relative_path
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding='utf-8')

print('Wrote', len(files), 'files.')
