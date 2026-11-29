import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export const AppPreloader = () => {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setProgress(100)
      const t = setTimeout(() => setVisible(false), 60)
      return () => clearTimeout(t)
    }

    const start = performance.now()
    const duration = 620
    let rafId = 0

    const tick = (now) => {
      const elapsed = now - start
      const ratio = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - ratio, 3)
      setProgress(Math.round(eased * 100))

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setVisible(false), 140)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] bg-dark-bg flex flex-col items-center justify-center gap-6 px-6 pointer-events-none select-none"
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <div className="absolute w-72 h-72 rounded-full bg-brand-primary/15 blur-[110px]" />

          {/* Dual Orbital Ring + Monogram */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-white/10 border-t-brand-primary border-r-brand-accent shadow-[0_0_24px_rgba(0,245,255,0.25)]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2.5 rounded-full border border-white/10 border-b-brand-secondary border-l-brand-primary/60"
            />
            <div className="w-12 h-12 rounded-full bg-surface/90 border border-white/15 flex items-center justify-center shadow-inner">
              <span className="font-heading font-bold text-lg tracking-tight text-white">
                MF<span className="text-brand-primary">.</span>
              </span>
            </div>
          </div>

          {/* Brand & Progress */}
          <div className="flex flex-col items-center gap-3 w-56">
            <div className="flex items-center justify-between w-full text-xs font-medium tracking-[0.2em] uppercase">
              <span className="text-white/90 font-heading">MOHD FAIZAN</span>
              <span className="text-brand-primary tabular-nums font-bold">{progress}%</span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden p-[1px]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent shadow-[0_0_12px_rgba(0,245,255,0.65)] transition-[width] duration-75 ease-out"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const RouteLoader = () => (
  <div className="min-h-[65dvh] flex flex-col items-center justify-center gap-5 px-6">
    <div className="relative w-14 h-14 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-white/10" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-primary border-r-brand-secondary animate-spin" />
      <div className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse shadow-[0_0_10px_rgba(20,241,149,0.8)]" />
    </div>
    <p className="text-xs uppercase tracking-[0.25em] text-text-muted font-medium">
      Loading Experience
    </p>
  </div>
)
