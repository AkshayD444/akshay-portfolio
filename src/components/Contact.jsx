import { motion, useScroll, useTransform } from 'framer-motion'
import { GitBranch, BriefcaseBusiness, ArrowRight, AtSign, Copy } from 'lucide-react'

const socials = [
  {
    name: 'GitHub',
    href: 'https://github.com/AkshayD444',
    icon: GitBranch,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/akshaydinu/',
    icon: BriefcaseBusiness,
  },
]

const Contact = () => {
  const { scrollYProgress } = useScroll()
  const floatY = useTransform(scrollYProgress, [0, 1], [-30, 30])
  const floatYNeg = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <section
      id="contact"
      className="section relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/10 w-[700px] h-[700px] rounded-full glow-green"
          style={{ y: floatY }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/6 right-1/8 w-[600px] h-[600px] rounded-full glow-teal"
          style={{ y: floatYNeg }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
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
            Get in touch
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-text mb-6 leading-none tracking-tighter font-serif"
          >
            Let&apos;s build something together
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary leading-relaxed max-w-2xl mx-auto"
          >
            I&apos;m open to collaborating on projects, discussing AI, systems,
            or anything in between. Reach me through GitHub, LinkedIn, or email.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Connect cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {socials.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-5 px-7 py-6 rounded-2xl border border-white/10 bg-surface/50 backdrop-blur-sm hover:border-accent/50 hover:bg-surface/80 transition-all duration-500"
                >
                  <div className="w-13 h-13 rounded-xl flex items-center justify-center text-accent border border-accent/20 bg-accent/5 group-hover:bg-accent group-hover:text-inverse transition-all">
                    <Icon size={22} />
                  </div>
                  <div>
                    <span className="block text-text font-medium">{social.name}</span>
                    <span className="block text-xs text-text-muted">
                      Connect with me
                    </span>
                  </div>
                  <ArrowRight size={16} className="text-text-muted group-hover:text-accent transition-colors ml-auto" />
                </a>
              )
            })}
          </motion.div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="p-10 rounded-2xl border border-white/10 bg-surface/50 backdrop-blur-sm text-center"
          >
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent mx-auto mb-8">
              <AtSign size={28} />
            </div>

            <h3 className="text-xl font-bold text-text mb-4">Email Me</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-8">
              Send me a message at{' '}
              <a
                href="mailto:akshaydinu9@gmail.com"
                className="text-accent hover:text-accent-hover underline underline-offset-4 transition-colors"
              >
                akshaydinu9@gmail.com
              </a>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => navigator.clipboard.writeText('akshaydinu9@gmail.com')}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-text hover:border-accent hover:text-accent transition-all"
              >
                <Copy size={16} /> Copy email
              </button>

              <a
                href="#home"
                className="bg-accent text-inverse px-8 py-4 rounded-xl font-semibold shadow-[0_0_25px_rgba(34,211,166,0.35)] hover:shadow-[0_0_40px_rgba(34,211,166,0.5)] hover:text-inverse transition-all active:scale-95"
              >
                Back to top <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 pt-16 border-t border-border/50 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-text-muted text-sm italic"
          >
            Akshay D. &bull; CSE (AI) student, TKM College of Engineering
          </motion.p>
        </div>
      </div>
    </section>
  )
}

export default Contact
