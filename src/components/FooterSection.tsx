import { GitBranch, Link2, Mail, Sparkles } from 'lucide-react'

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
            href="mailto:krishnaasaini644@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
          <a
            href="https://github.com/Krishna12-web"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            aria-label="GitHub"
          >
            <GitBranch className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/krishna-saini-tech/"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
            aria-label="LinkedIn"
          >
            <Link2 className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
