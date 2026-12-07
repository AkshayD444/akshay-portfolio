import { motion, useScroll, useTransform } from 'framer-motion'

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, [0, 1], [0, 100])

  return (
    <motion.div
      className="fixed top-0 left-0 h-[3px] w-full bg-transparent z-[60] overflow-hidden"
      style={{ pointerEvents: 'none' }}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-accent via-[#06b6d4] to-[#818cf8] shadow-[0_0_15px_rgba(34,211,166,0.6)]"
        style={{ width: progress }}
      />
    </motion.div>
  )
}

export default ScrollProgress
