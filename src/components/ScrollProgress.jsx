import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { FaArrowUp } from 'react-icons/fa'

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent origin-left z-[60] pointer-events-none shadow-[0_0_12px_rgba(0,245,255,0.65)]"
    />
  )
}

export const BackToTopButton = ({ onScrollTop }) => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = () => {
    if (onScrollTop) {
      onScrollTop()
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleClick}
          className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 w-11 h-11 rounded-full glass-card border border-white/15 flex items-center justify-center text-brand-primary hover:border-brand-primary/50 hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] transition-all cursor-pointer"
        >
          <FaArrowUp size={15} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
