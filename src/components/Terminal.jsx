import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const commands = [
  { command: 'whoami', output: 'Akshay — Computer Science Engineer' },
  { command: 'cat interests.txt', output: 'AI, Software Development, Computer Systems' },
  { command: 'cat status.txt', output: 'Always learning. Always building.' },
]

const Terminal = () => {
  const terminalRef = useRef(null)
  const isInView = useInView(terminalRef, { once: true, margin: '-150px' })
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const interval = setInterval(() => {
      setVisibleLines((prev) =>
        prev >= commands.length ? commands.length : prev + 1
      )
    }, 1200)

    return () => clearInterval(interval)
  }, [isInView])

  return (
    <motion.div
      ref={terminalRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-lg rounded-xl overflow-hidden border border-white/10 bg-[#111A28] shadow-2xl shadow-[#22D3A6]/10"
    >
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-500" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="text-text/60 text-xs ml-3 font-mono">
          akshay@portfolio: ~
        </span>
      </div>

      <div className="p-5 font-mono text-sm min-h-[200px] space-y-5">
        <p className="text-[#22D3A6]">$ ./initialize_profile.sh</p>

        {commands.slice(0, visibleLines).map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.2 }}
          >
            <p className="text-text/70">
              <span className="text-[#22D3A6]">➜</span> {item.command}
            </p>
            <p className="text-text/50 mt-2 pl-6">
              {item.output}
            </p>
          </motion.div>
        ))}

        {visibleLines === commands.length && (
          <p className="text-[#22D3A6] animate-pulse">
            $ <span className="text-text">▋</span>
          </p>
        )}
      </div>
    </motion.div>
  )
}

export default Terminal
