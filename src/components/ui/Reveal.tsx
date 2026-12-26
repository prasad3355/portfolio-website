import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { MOTION_EASE, VIEWPORT_ONCE } from '@/components/ui/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/**
 * Subtle viewport reveal that keeps content readable even if JavaScript
 * animations fail or are interrupted (opacity starts at 1).
 */
export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.42, delay, ease: MOTION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
