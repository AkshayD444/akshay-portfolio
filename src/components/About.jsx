import { motion, useScroll, useTransform } from 'framer-motion'
import { Code, Layers, ShieldAlert, Monitor } from 'lucide-react'

const interests = [
  {
    icon: Monitor,
    title: 'Artificial Intelligence',
    description:
      'Machine learning, neural networks, and making software that learns from data.',
    color: 'from-accent/20 to-[#818cf8]/20',
    accent: 'text-accent',
  },
  {
    icon: Layers,
    title: 'Software Development',
    description:
      'Building clean, working applications end to end, from idea to deployment.',
    color: 'from-[#06b6d4]/20 to-[#818cf8]/20',
    accent: 'text-[#06b6d4]',
  },
  {
    icon: Code,
    title: 'Computer Systems',
    description:
      'Low-level computing — how memory, processors, and operating systems actually work.',
    color: 'from-[#818cf8]/20 to-[#f472b6]/20',
    accent: 'text-[#818cf8]',
  },
  {
    icon: ShieldAlert,
    title: 'Cybersecurity',
    description:
      'Understanding how systems are attacked and how to defend them.',
    color: 'from-[#f472b6]/20 to-[#34d399]/20',
    accent: 'text-[#f472b6]',
  },
]

const About = () => {
  const { scrollYProgress } = useScroll()
  const floatOffset = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const floatOffsets = [
    useTransform(scrollYProgress, [0, 1], [0, 0]),
    useTransform(scrollYProgress, [0, 1], [-9, 9]),
    useTransform(scrollYProgress, [0, 1], [-18, 18]),
    useTransform(scrollYProgress, [0, 1], [-27, 27]),
  ]

  return (
    <section
      id="about"
      className="section relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full glow-green"
          style={{ y: floatOffset }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs font-medium text-accent mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            About me
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-text mb-6 leading-none tracking-tighter font-serif"
          >
            Understanding how things work,<br />
            <span className="text-accent">then building them.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            I&apos;m Akshay, a Computer Science and Engineering (AI) student at{' '}
            <span className="text-text font-medium">TKM College of Engineering</span>. My
            curiosity has always been less about using technology and more about
            understanding how it works under the hood.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-secondary leading-relaxed text-lg"
            >
              Whether it&apos;s tracing how a neural network arrives at a prediction,
              what happens between a keypress and a pixel on screen, or how packets
              move through a network, I enjoy digging into the layers beneath the
              interface.
            </motion.p>

            <div className="pt-8 border-t border-border/50">
              <p className="text-secondary leading-relaxed mb-6">
                My interests span{' '}
                <span className="text-text font-medium">AI and machine learning</span>,
                {' '}
                <span className="text-text font-medium">software development</span>,
                {' '}
                <span className="text-text font-medium">computer systems and low-level
                computing</span>, and{' '}
                <span className="text-text font-medium">cybersecurity</span> — areas
                where I can build things while learning how they truly function.
              </p>

              <div className="flex flex-wrap gap-3">
                {['Python', 'C', 'C++', 'R', 'FastAPI', 'OpenCV', 'MediaPipe', 'PostgreSQL'].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-muted bg-surface/50 hover:bg-accent/10 hover:text-accent hover:border-accent transition-all"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Interest cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {interests.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                  style={{ y: floatOffsets[i] }}
                  className={`p-8 rounded-2xl border border-white/10 bg-surface/40 backdrop-blur-sm group relative overflow-hidden transition-all duration-500 hover:border-accent/40 hover:bg-surface/60 ${item.color}`}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-white/5 blur-[20px] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10 flex items-center gap-3 mb-5">
                    <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${item.accent}/10 border border-${item.accent.replace('text-', '')}/20 ${item.accent}`}>
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-text">{item.title}</h3>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
