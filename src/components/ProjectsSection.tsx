import { Rocket } from 'lucide-react'
import { motion } from 'framer-motion'
import { MagneticText } from './MagneticText'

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
    title: 'GuardianLens',
    description: 'AI-powered intelligent surveillance and safety monitoring system designed to detect suspicious activities and improve real-time security.',
    problem: 'Manual safety monitoring of camera feeds is labor-intensive, slow to respond, and prone to human oversight.',
    solution: 'Developed deep learning models using computer vision to analyze live camera feeds, identify suspicious behavior, and generate instant alerts.',
    stack: ['Python', 'OpenCV', 'YOLO', 'PyTorch', 'React']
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


            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
