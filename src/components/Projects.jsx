import { motion, useScroll, useTransform } from 'framer-motion'
import { ExternalLink, CircuitBoard, Code, Command, Database } from 'lucide-react'

const projects = [
  {
    title: 'AI Learning Assistant',
    icon: Database,
    description:
      'An AI-powered learning assistant with a FastAPI backend, PostgreSQL database with pgvector for vector search, and Google Gemini embeddings to ground responses in source material.',
    technologies: ['FastAPI', 'PostgreSQL', 'pgvector', 'Gemini', 'Python'],
    href: 'https://github.com/AkshayD444/RagLearn',
  },
  {
    title: 'Gesture-Controlled Game',
    icon: Code,
    description:
      'A computer-vision game controlled through a webcam. Built with Python, OpenCV, and MediaPipe, it tracks hand gestures in real time and maps them to in-game actions.',
    technologies: ['Python', 'OpenCV', 'MediaPipe'],
    href: 'https://github.com/AkshayD444/Tomb-raider-gesture-control',
  },
  {
    title: 'Network Intrusion Detection System',
    icon: CircuitBoard,
    description:
      'A machine learning-based intrusion detection system evaluated on the CICIoT2023 dataset. I trained and compared multiple ML algorithms, and Random Forest with selected features produced the best results in my evaluation.',
    technologies: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    href: null,
  },
  {
    title: 'Automatic Speed Detection and Warning System',
    icon: Command,
    description:
      'An Arduino-based system that detects vehicle speed and issues warnings. A hardware-focused project combining embedded C with sensors to monitor speed in real time.',
    technologies: ['Arduino', 'Embedded C', 'Sensors'],
    href: null,
  },
]

const ProjectCard = ({ project, index }) => {
  const { scrollYProgress } = useScroll()
  const cardY = useTransform(scrollYProgress, [0, 1], [40, 0])

  const Icon = project.icon || Code

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ y: cardY }}
      whileHover={{ y: -8 }}
      className="relative overflow-hidden rounded-2xl border border-white/5 bg-surface/60 backdrop-blur-sm p-8 transition-all duration-700 hover:border-accent/40 hover:bg-surface/80"
    >
      {/* Abstract technical visual panel */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-[#06b6d4]/10" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-accent/20 blur-[60px]"
        />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent border border-accent/20 group-hover:bg-accent group-hover:text-inverse transition-all">
            <Icon size={20} />
          </div>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-text mb-4 leading-tight group-hover:text-accent transition-colors">
          {project.title}
        </h3>

        <p className="text-text-secondary leading-relaxed mb-6 text-sm">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded text-[10px] font-medium border border-border text-muted bg-surface/50 hover:bg-accent/10 hover:text-accent hover:border-accent transition-all"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
          >
            View on GitHub
            <ExternalLink size={14} />
          </a>
        ) : (
          <span className="text-xs text-muted font-mono">Source not publicly available</span>
        )}
      </div>
    </motion.div>
  )
}

const Projects = () => {
  return (
    <section
      id="projects"
      className="section relative overflow-hidden bg-background"
    >
      <div className="container relative z-10">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs font-medium text-accent mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Selected work
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-text mb-6 leading-none tracking-tighter font-serif"
          >
            Featured Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary leading-relaxed"
          >
            Each project below is something I actually built and evaluated. Links go
            to real repositories only where the source is publicly available.
          </motion.p>
        </div>

        {/* Balanced 2-column editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
