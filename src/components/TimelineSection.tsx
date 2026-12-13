import { PieChart, Star, Trophy } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { MagneticText } from './MagneticText'

const events = [
  { year: '2026', title: 'Technical Head', org: 'HackLoop', detail: 'Leading product and engineering initiatives for AI-driven competition platform.' },
  { year: '2025', title: 'Google Gemini Ambassador', org: 'Google', detail: 'Represented Gemini on campus while mentoring student AI teams.' },
  { year: '2025', title: 'E-Cell IIT Bombay', org: 'Campus Ambassador', detail: 'Built partnerships and organized technical workshops for founders.' },
  { year: '2024', title: 'Freelance AI Projects', org: 'Independent', detail: 'Delivered AI products and research components for startups and classrooms.' },
  { year: '2024', title: 'B.Tech Computer Science', org: 'ABESIT', detail: 'Ongoing undergraduate program focused on machine learning and software engineering.' }
]

export const TimelineSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(124,58,237,0.1),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Timeline</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              <MagneticText>Milestones with momentum.</MagneticText>
            </h2>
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
