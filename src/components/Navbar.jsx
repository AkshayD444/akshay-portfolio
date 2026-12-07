import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Terminal } from 'lucide-react'
import { useScroll, useTransform } from 'framer-motion'

const links = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(
    typeof window !== 'undefined' && window.scrollY > 20
  )

  const { scrollYProgress } = useScroll()
  const blurAmount = useTransform(scrollYProgress, [0, 0.1], [0, 20])

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const toggleMenu = () => setMenuOpen((prev) => !prev)

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[50] border-b border-white/5 transition-all duration-500 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-xl shadow-glow'
            : 'bg-background/60 backdrop-blur-md'
        }`}
        style={{ backdropFilter: `blur(${blurAmount}px)` }}
      >
        <div className="container h-20 flex items-center justify-between relative z-20">
          <a
            href="#home"
            className="flex items-center gap-2.5 text-xl font-bold text-accent tracking-tighter"
            onClick={() => setMenuOpen(false)}
          >
            <Terminal className="inline" size={20} />
            <span className="font-serif italic">akshay</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium transition-colors text-secondary hover:text-accent relative"
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-text p-2.5 hover:text-accent transition-colors rounded-lg hover:bg-surface/50"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden flex flex-col gap-4 px-6 pb-8 bg-surface border-b border-border backdrop-blur-xl"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-base font-medium py-3 text-secondary hover:text-accent"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </nav>
    </>
  )
}

export default Navbar
