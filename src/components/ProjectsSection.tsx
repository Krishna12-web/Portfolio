import { ExternalLink, GitBranch, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'
import { MagneticText } from './MagneticText'

interface ProjectItem {
  title: string
  description: string
  problem: string
  solution: string
  stack: string[]
  repoUrl?: string
  liveUrl?: string
}

const projects: ProjectItem[] = [
  {
    title: 'GenoLens',
    description: 'Genomics workbench and pipeline for biomarker discovery, ClinVar variant pathogenicity scoring, and FASTQ-to-VCF analysis.',
    problem: 'Genomics workflows often suffer from data leakage in biomarker selection and fragmented command-line tooling.',
    solution: 'Built a workbench with Welch t-tests, Benjamini-Hochberg FDR, fold-isolated L1 logistic regression, gradient-boosted variant scoring, and an nf-core/sarek pipeline.',
    stack: ['Python', 'Scikit-Learn', 'Nextflow', 'ClinVar', 'Docker'],
    repoUrl: 'https://github.com/Krishna12-web/GenoLens'
  },
  {
    title: 'GuardianLens',
    description: 'Privacy-first AI home companion for elder care designed so aging at home feels safe, not surveilled.',
    problem: 'Traditional home monitoring relies on invasive cloud video feeds and slow manual oversight.',
    solution: 'Engineered a privacy-first AI companion using Python, FastAPI, React, and NEAR Protocol to detect safety events locally and deliver instant alerts.',
    stack: ['TypeScript', 'React', 'Python', 'FastAPI', 'NEAR Protocol'],
    repoUrl: 'https://github.com/Krishna12-web/GuardianLens'
  },
  {
    title: 'TLScope',
    description: 'AI-assisted email forensic analyzer auditing SMTP, IMAP, and POP3 cryptographic security from PCAP network captures.',
    problem: 'Auditing email server traffic for outdated TLS, weak ciphers, and plaintext leaks requires deep manual packet inspection.',
    solution: 'Integrated TShark packet parsing with Geo-IP mapping and an AI security assistant for clear risk summaries and remediation steps.',
    stack: ['JavaScript', 'TShark', 'Network Forensics', 'Geo-IP', 'AI Security'],
    repoUrl: 'https://github.com/Krishna12-web/TLScope'
  },
  {
    title: 'Voice Khata',
    description: 'Voice-first digital udhaar (credit) ledger built for Indian kirana shopkeepers using natural Hindi and Hinglish conversations.',
    problem: 'Typing customer names and credit entries into English-first dashboards slows shopkeepers down during peak hours.',
    solution: 'Created a conversational voice ledger to record credit, track balances, and send automated WhatsApp payment reminders.',
    stack: ['TypeScript', 'React', 'Voice AI', 'Hindi/Hinglish', 'WhatsApp'],
    repoUrl: 'https://github.com/Krishna12-web/Voice-Khata-'
  },
  {
    title: 'Munim',
    description: 'Payment analytics app for small merchants turning CSV reports and Paytm settlements into sales forecasts and customer insights.',
    problem: 'Small merchants lack simple tools to spot unusual sales days, forecast cash flow, and re-engage lapsed customers.',
    solution: 'Built secure merchant accounts with encrypted Paytm sync, weekday-weighted forecasting, anomaly detection, and WhatsApp follow-up drafts.',
    stack: ['Python', 'Analytics', 'Forecasting', 'Paytm Sync', 'Encryption'],
    repoUrl: 'https://github.com/Krishna12-web/Munim'
  },
  {
    title: 'EchoGuard',
    description: 'Privacy-first offline desktop app scanning microphone audio with on-device Vosk transcription to flag scam and ransom indicators.',
    problem: 'Phone and voice scam detection tools often require cloud audio uploads that compromise user privacy.',
    solution: 'Implemented fully offline Vosk speech-to-text with heuristic scam detection, local SQLite logging, and periodic reports.',
    stack: ['Python', 'Vosk', 'SQLite', 'Offline NLP', 'Desktop'],
    repoUrl: 'https://github.com/Krishna12-web/EchoGuard'
  },
  {
    title: 'NeuroVessel AI',
    description: 'AI platform for neurovascular image analysis that reduces manual segmentation time and improves diagnosis accuracy.',
    problem: 'Manual evaluation of neurovascular scans is expensive, slow, and error-prone.',
    solution: 'Developed end-to-end pipelines for preprocessing, model training, and inference delivering clinical-grade segmentation insights.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'Google Cloud'],
    repoUrl: 'https://github.com/Krishna12-web/NeuroVessel-AI2'
  },
  {
    title: 'ProfitCatalyst',
    description: 'MSP growth and IT budget optimization platform combining profitability analytics, client management, and Gemini AI insights.',
    problem: 'Managed service providers juggle fragmented sales, margin, and client reporting tools across multiple dashboards.',
    solution: 'Unified MRR tracking, margin breakdowns, pipeline integrations, and Gemini-powered executive summaries in a glassmorphic SPA.',
    stack: ['TypeScript', 'React', 'Gemini API', 'Analytics', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Krishna12-web/ProfitCatalyst'
  },
  {
    title: 'ReMat (MartKart)',
    description: 'Hyperlocal marketplace for buying and selling leftover construction materials nearby to reduce job-site waste.',
    problem: 'Usable surplus building materials frequently go to waste because local contractors lack an easy way to trade them.',
    solution: 'Built a full-featured marketplace with photo listings, location search, purchase requests, and seller ratings.',
    stack: ['JavaScript', 'Marketplace', 'Search', 'Reviews'],
    repoUrl: 'https://github.com/Krishna12-web/ReMat'
  },
  {
    title: 'WiVigil',
    description: 'Experimental Wi-Fi Channel State Information (CSI) sensing system using dual ESP32 boards and Python signal analysis.',
    problem: 'Camera-free room activity sensing requires capturing and interpreting subtle wireless signal perturbations.',
    solution: 'Built an ESP32 transmitter-receiver USB serial pipeline with Python scripts to collect and analyze CSI patterns for walking and sitting.',
    stack: ['Python', 'ESP32', 'Wi-Fi CSI', 'Signal Processing', 'IoT'],
    repoUrl: 'https://github.com/Krishna12-web/WiVigil'
  },
  {
    title: 'Whitehat',
    description: 'Cinematic ultra-luxury real estate platform featuring a 150-frame scroll-triggered canvas animation and curated estate showcases.',
    problem: 'High-end architectural portfolios need fluid, tactile visual storytelling without sacrificing scroll responsiveness.',
    solution: 'Engineered sequential 150-frame canvas playback synchronized with GSAP ScrollTrigger and modern UI components.',
    stack: ['JavaScript', 'GSAP', 'HTML5 Canvas', 'ScrollTrigger'],
    repoUrl: 'https://github.com/Krishna12-web/Whitehat',
    liveUrl: 'https://whitehat-phi.vercel.app'
  },
  {
    title: 'Jarvis Assistant',
    description: 'Voice-powered automation assistant with NLP, system control, and intelligent task orchestration.',
    problem: 'Non-technical users need a reliable assistant to automate productivity workflows.',
    solution: 'Built a modular listener-parsing-action system using speech recognition, task planning, and browser automation.',
    stack: ['Python', 'SpeechRecognition', 'NLP', 'Flask', 'UI Automation'],
    repoUrl: 'https://github.com/Krishna12-web/Jarvis-chatbot'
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
    title: 'Lunar DEM Research',
    description: 'Computer vision research generating lunar Digital Elevation Models from single-image terrain data.',
    problem: 'Accurate planetary terrain modeling is limited by sparse ground truth and high compute costs.',
    solution: 'Designed neural reconstruction pipelines with geometric priors and synthetic augmentation.',
    stack: ['Python', 'OpenCV', 'PyTorch', 'NumPy', 'Matplotlib']
  }
]

export const ProjectsSection = () => {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-transparent py-28 md:py-36">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.16),transparent_24%),radial-gradient(circle_at_80%_30%,_rgba(236,72,153,0.08),transparent_24%)] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm uppercase tracking-[0.34em] text-slate-400">Projects</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
            <MagneticText>Premium case studies for AI systems.</MagneticText>
          </h2>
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
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-300">
                  <Rocket className="h-4 w-4 text-violet-300" />
                  {project.stack[0]}
                </span>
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

              {(project.repoUrl || project.liveUrl) && (
                <div className="mt-6 flex flex-wrap gap-3 pt-2">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400/35 hover:bg-white/10 hover:text-white"
                    >
                      <GitBranch className="h-3.5 w-3.5 text-violet-300" />
                      View on GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200 transition hover:border-cyan-400/40 hover:bg-cyan-500/20 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
