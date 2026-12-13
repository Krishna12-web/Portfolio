import { MessageCircle } from 'lucide-react'
import { FadeIn } from './FadeIn'
import { MagneticText } from './MagneticText'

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
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(236,72,153,0.12),transparent_24%),radial-gradient(circle_at_20%_80%,_rgba(59,130,246,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Testimonials</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              <MagneticText>Trusted by mentors and collaborators.</MagneticText>
            </h2>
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
