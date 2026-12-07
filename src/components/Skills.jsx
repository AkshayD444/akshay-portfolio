import { motion } from 'framer-motion'
import { Terminal, CircuitBoard, Layers, Code2 } from 'lucide-react'

const categories = [
  {
    title: 'Programming',
    icon: Terminal,
    color: 'border-accent/30 bg-accent/5',
    accent: 'text-accent',
    skills: ['Python', 'C', 'C++', 'R'],
  },
  {
    title: 'AI / ML',
    icon: CircuitBoard,
    color: 'border-[#818cf8]/30 bg-[#818cf8]/5',
    accent: 'text-[#818cf8]',
    skills: ['Machine Learning', 'scikit-learn', 'Pandas', 'NumPy', 'Google Gemini'],
  },
  {
    title: 'Computer Vision',
    icon: Layers,
    color: 'border-[#06b6d4]/30 bg-[#06b6d4]/5',
    accent: 'text-[#06b6d4]',
    skills: ['OpenCV', 'MediaPipe'],
  },
  {
    title: 'Backend & Other',
    icon: Code2,
    color: 'border-[#34d399]/30 bg-[#34d399]/5',
    accent: 'text-[#34d399]',
    skills: ['FastAPI', 'PostgreSQL', 'pgvector', 'Arduino', 'Git'],
  },
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="section relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full glow-teal" />
        <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full glow-green" />
      </div>

      <div className="container relative z-10">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border text-xs font-medium text-accent mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Tech stack
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-text mb-6 leading-none tracking-tighter font-serif"
          >
            Tools I work with
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary leading-relaxed"
          >
            I only list technologies I&apos;ve actually used in projects — no
            inflated skill bars, no claimed expertise I haven&apos;t earned.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, i) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className={`p-10 rounded-2xl border border-white/10 bg-surface/50 backdrop-blur-sm group relative overflow-hidden transition-all duration-500 ${category.color} hover:border-accent/50 hover:shadow-accent`}
              >
                <div className="relative z-10 flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-accent border border-accent/20 bg-accent/5 group-hover:bg-accent group-hover:text-inverse transition-all">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-text">{category.title}</h3>
                </div>

                <div className="relative z-10 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2.5 rounded-lg text-sm font-medium border border-border text-muted bg-surface/50 hover:bg-accent/10 hover:text-accent hover:border-accent/50 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Decorative gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            )
          })}
        </div>

        <div className="mt-16 pt-12 border-t border-border/50 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-text-muted text-sm italic"
          >
            Proficiency is demonstrated through projects — not claimed through
            percentages.
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default Skills
