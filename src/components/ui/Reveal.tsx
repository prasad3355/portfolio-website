import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '@/components/ui/motion'

export type RevealVariant = 'up' | 'left' | 'right' | 'scale'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  variant?: RevealVariant
}

function getInitial(variant: RevealVariant, y: number) {
  switch (variant) {
    case 'left':
      return { opacity: 0, x: -28, y: 0 }
    case 'right':
      return { opacity: 0, x: 28, y: 0 }
    case 'scale':
      return { opacity: 0, scale: 0.96, y: 18 }
    case 'up':
    default:
      return { opacity: 0, y }
  }
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  variant = 'up',
}: RevealProps) {
  return (
    <motion.div
      initial={getInitial(variant, y)}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
