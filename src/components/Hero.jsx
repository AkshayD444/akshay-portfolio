import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, GitBranch, BriefcaseBusiness, AtSign, Copy } from 'lucide-react'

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

const Hero = () => {
  const { scrollYProgress } = useScroll()
  const floatY = useTransform(scrollYProgress, [0, 1], [-20, 20])
  const floatYNeg = useTransform(scrollYProgress, [0, 1], [20, -20])

  const headlineItems = [
    'Hey, I',
    "’m",
    ' Akshay.',
  ]

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center overflow-hidden bg-background selection:bg-accent selection:text-inverse"
    >
      {/* Atmospheric background layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full glow-green"
          style={{ y: floatY }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] rounded-full glow-teal"
          style={{ y: floatYNeg }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px]"
          pointerEvents="none"
        />
      </div>

      <div className="container relative z-10 flex flex-col lg:flex-row gap-12 items-center min-h-[calc(100vh-80px)] px-6">
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:w-1/2 lg:pr-12"
        >
          <div className="flex items-center gap-2.5 mb-10 opacity-0 animate-in">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-px h-5 bg-accent animate-pulse"
            />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-accent font-mono text-sm tracking-wider"
            >
              &lt; Hello World /&gt;
            </motion.span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-text leading-none mb-8 tracking-tighter"
          >
            {headlineItems.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl md:text-2xl text-secondary mb-10 font-medium leading-relaxed max-w-lg italic font-serif"
          >
            Computer Science &amp; Engineering (AI) student at TKM College of
            Engineering. Building intelligent systems and exploring how software
            works under the hood.
          </motion.h2>

          <div className="flex flex-wrap gap-5 mb-12 opacity-0 animate-in">
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              href="#projects"
              className="bg-accent text-inverse px-10 py-5 rounded-xl font-semibold shadow-[0_0_25px_rgba(34,211,166,0.35)] hover:shadow-[0_0_40px_rgba(34,211,166,0.5)] hover:text-inverse transition-all active:scale-95"
            >
              Explore Projects <span className="ml-2">→</span>
            </motion.a>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              href="#contact"
              className="border border-border text-text px-10 py-5 rounded-xl font-semibold hover:border-accent hover:text-accent transition-all active:scale-95"
            >
              Contact Me
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex items-center gap-6">
              {socials.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    className="w-13 h-13 rounded-xl border border-border flex items-center justify-center text-secondary hover:text-accent hover:bg-surface-hover hover:border-accent transition-all group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Icon size={20} className="relative z-10" />
                  </a>
                )
              })}
              <a
                href="mailto:akshaydinu9@gmail.com"
                className="w-13 h-13 rounded-xl border border-border flex items-center justify-center text-secondary hover:text-accent hover:bg-surface-hover hover:border-accent transition-all group relative overflow-hidden"
                aria-label="Email"
              >
                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <AtSign size={20} className="relative z-10" />
              </a>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText('akshaydinu9@gmail.com')}
              className="w-13 h-13 rounded-xl border border-border flex items-center justify-center text-secondary hover:text-accent hover:bg-surface-hover hover:border-accent transition-all group relative overflow-hidden"
              aria-label="Copy email address"
            >
              <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Copy size={18} className="relative z-10" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right: Creative technical visual */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:w-1/2 flex justify-center relative"
        >
          <motion.div
            className="relative w-full max-w-lg aspect-square"
            style={{ y: floatY }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Terminal frame visual */}
            <div className="absolute inset-0 rounded-2xl border border-white/10 bg-surface/80 backdrop-blur-md shadow-2xl overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10 bg-surface/50">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="p-6 font-mono text-xs text-text/60 leading-relaxed h-full overflow-hidden">
                <div className="mb-4">
                  <span className="text-accent">$</span>{' '}
                  <span className="text-text/80">cat profile.txt</span>
                </div>
                <div className="mb-2 opacity-60">Akshay D.</div>
                <div className="mb-2 opacity-60">CSE (AI) · TKM College</div>
                <div className="mb-4 opacity-60">AI · Systems · Security</div>
                <div>
                  <span className="text-accent">$</span>{' '}
                  <span className="text-text/80">./run --mode=creative</span>
                </div>
                <div className="mt-4 text-[#22D3A6] animate-pulse">$ <span className="text-text">▋</span></div>
              </div>
            </div>
            {/* Floating code particles */}
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full border border-accent/20 bg-accent/5 backdrop-blur" />
            <div className="absolute bottom-6 left-6 w-12 h-12 rounded-full border border-[#06b6d4]/20 bg-[#06b6d4]/5 backdrop-blur" />
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 text-text/50 hover:text-accent transition-colors"
        aria-label="Scroll to About"
      >
        <span className="sr-only">Scroll down</span>
        <ArrowDown className="w-5 h-5 text-text/50" />
      </a>
    </section>
  )
}

export default Hero
