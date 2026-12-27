import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Slim scroll progress hairline attached to the sticky header.
 * Transform-only (scaleX) for 60fps compositing.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent/70 via-accent to-amber-300/90"
    />
  )
}
