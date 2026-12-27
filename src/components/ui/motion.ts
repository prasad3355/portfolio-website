import type { Variants } from 'framer-motion'

/**
 * Shared cinematic motion tokens for a polished engineering portfolio.
 * Uses GPU-composited transform & opacity properties only.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const
export const CINEMATIC_EASE = [0.16, 1, 0.3, 1] as const

export const SPRING_SMOOTH = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
}

export const SPRING_TILT = {
  stiffness: 480,
  damping: 38,
  mass: 0.35,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14 as const,
}

export const transitionFast = {
  duration: 0.2,
  ease: MOTION_EASE,
}

export const transitionSmooth = {
  duration: 0.55,
  ease: CINEMATIC_EASE,
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

export const staggerItemUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: CINEMATIC_EASE },
  },
}

export const staggerItemScale: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: CINEMATIC_EASE },
  },
}
