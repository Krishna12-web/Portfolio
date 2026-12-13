import { useEffect, useRef, useState } from 'react'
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
import { GlassShatterTransition, type ShatterTrigger } from './components/GlassShatterTransition'
import { GitBranch, Link2, Menu, Sparkles, X } from 'lucide-react'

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
  const [shatterTrigger, setShatterTrigger] = useState<ShatterTrigger | null>(null)
  const shatterCounterRef = useRef(0)
  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({} as Record<SectionId, HTMLElement | null>)
  const rafRef = useRef<number | null>(null)

  const setSectionRef = (id: SectionId) => (element: HTMLElement | null) => {
    sectionRefs.current[id] = element
  }

  const scrollToSection = (id: SectionId, event?: React.MouseEvent<HTMLElement>) => {
    const section = sectionRefs.current[id]
    if (!section) return

    const targetTop = section.getBoundingClientRect().top + window.scrollY
    const isAlreadyAtTarget = Math.abs(targetTop - window.scrollY) < 24

    setActiveSection(id)
    setMobileMenuOpen(false)

    if (isAlreadyAtTarget) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      section.scrollIntoView({ behavior: 'instant', block: 'start' })
      return
    }

    let originX = window.innerWidth / 2
    let originY = window.innerHeight / 2

    if (event) {
      if (event.clientX !== 0 || event.clientY !== 0) {
        originX = event.clientX
        originY = event.clientY
      } else if (event.currentTarget) {
        const rect = event.currentTarget.getBoundingClientRect()
        originX = rect.left + rect.width / 2
        originY = rect.top + rect.height / 2
      }
    }

    shatterCounterRef.current += 1
    setShatterTrigger({
      id: shatterCounterRef.current,
      originX,
      originY
    })

    requestAnimationFrame(() => {
      section.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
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
    <div className="relative min-h-screen overflow-x-hidden bg-transparent text-white">
      <div className="fixed inset-0 z-[-10] overflow-hidden pointer-events-none">
        <div className="absolute inset-0">
          <div className="relative h-full w-full overflow-hidden rounded-none bg-transparent shadow-[0_0_120px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-transparent shadow-[inset_0_0_80px_rgba(0,0,0,0.35)]" />
            <div className="absolute inset-0 overflow-hidden bg-transparent">
              <CanvasPortrait progress={scrollProgress} />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.08),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.04),transparent_24%)] pointer-events-none" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <button
            type="button"
            className="flex items-center gap-2 rounded-full px-3 py-2 transition hover:bg-white/5"
            onClick={(e) => scrollToSection('home', e)}
            aria-label="Go to home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-violet-500/10 text-violet-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-semibold tracking-tight text-white">Krishna Saini</span>
          </button>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={(e) => scrollToSection(item.id, e)}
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
              href="https://github.com/Krishna12-web"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
              aria-label="GitHub"
            >
              <GitBranch className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/krishna-saini-tech/"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:bg-white/10"
              aria-label="LinkedIn"
            >
              <Link2 className="h-4 w-4" />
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
                  onClick={(e) => scrollToSection(item.id, e)}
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
          <HomeSection onNavigate={(e) => scrollToSection('projects', e)} />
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

      <GlassShatterTransition
        trigger={shatterTrigger}
        onComplete={() => setShatterTrigger(null)}
      />
    </div>
  )
}

export default App
