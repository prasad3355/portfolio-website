import { useRef, type PointerEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { SPRING_TILT } from '@/components/ui/motion'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  glare?: boolean
}

/**
 * Responsive, subtle 3D tilt wrapper using Framer Motion values
 * (zero React re-renders on pointer move). Disables tilt on touch devices
 * and when prefers-reduced-motion is enabled.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 3,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rawGlareX = useMotionValue(50)
  const rawGlareY = useMotionValue(50)
  const rawGlareOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, SPRING_TILT)
  const rotateY = useSpring(rawRotateY, SPRING_TILT)
  const glareOpacity = useSpring(rawGlareOpacity, { stiffness: 380, damping: 32 })

  const glareBackground = useMotionTemplate`radial-gradient(340px circle at ${rawGlareX}% ${rawGlareY}%, rgba(249, 115, 22, 0.075), rgba(255, 255, 255, 0.02) 42%, transparent 72%)`

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !ref.current) {
      return
    }
    const rect = ref.current.getBoundingClientRect()
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))

    rawRotateX.set((0.5 - py) * maxTilt * 2)
    rawRotateY.set((px - 0.5) * maxTilt * 2)
    rawGlareX.set(px * 100)
    rawGlareY.set(py * 100)
    rawGlareOpacity.set(1)
  }

  function handlePointerLeave() {
    rawRotateX.set(0)
    rawRotateY.set(0)
    rawGlareOpacity.set(0)
  }

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
              }
        }
        className={`relative will-change-transform ${className}`}
      >
        {children}
        {glare && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: glareOpacity,
            }}
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
          />
        )}
      </motion.div>
    </div>
  )
}
