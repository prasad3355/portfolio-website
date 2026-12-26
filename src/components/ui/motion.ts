/**
 * Shared Framer Motion configuration for a calm, refined engineering portfolio.
 * Uses GPU-friendly transform & opacity transitions only.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12 as const,
}

export const transitionFast = {
  duration: 0.22,
  ease: MOTION_EASE,
}

export const transitionSmooth = {
  duration: 0.42,
  ease: MOTION_EASE,
}

export const transitionSection = {
  duration: 0.48,
  ease: MOTION_EASE,
}
