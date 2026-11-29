import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Certificates', path: '/certificates' },
  { name: 'Contact', path: '/contact' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-dark-bg/85 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.75)]'
          : 'py-4 sm:py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="text-lg sm:text-xl md:text-2xl font-bold font-heading text-white tracking-wider group flex items-center gap-0.5 shrink-0"
        >
          <span>MOHD FAIZAN</span>
          <span className="text-brand-primary transition-transform duration-300 group-hover:scale-125 inline-block">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 bg-white/[0.04] border border-white/[0.09] rounded-full px-2 py-1.5 backdrop-blur-md"
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-3.5 lg:px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-text-muted hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/12 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            to="/contact"
            className="btn-premium px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 hover:from-brand-primary/30 hover:to-brand-secondary/30 border border-brand-primary/40 text-white text-sm font-semibold hover:shadow-[0_0_22px_rgba(0,245,255,0.3)]"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-white rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 p-4 rounded-2xl bg-surface/95 backdrop-blur-2xl border border-white/10 shadow-2xl flex flex-col gap-1.5 md:hidden"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 min-h-[44px] flex items-center rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-primary/15 text-brand-primary border border-brand-primary/30'
                      : 'text-text-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              )
            })}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-premium mt-2 px-4 py-3 min-h-[44px] flex items-center justify-center rounded-xl text-center font-semibold bg-gradient-to-r from-brand-primary to-brand-accent text-dark-bg"
            >
              Hire Me
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
