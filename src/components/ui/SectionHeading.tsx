import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { CINEMATIC_EASE, VIEWPORT_ONCE } from '@/components/ui/motion'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: string
  aside?: ReactNode
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  aside,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="relative mb-12 flex flex-col gap-6 pb-8 md:mb-16 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-2xl">
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, ease: CINEMATIC_EASE },
            },
          }}
          className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted"
        >
          <span className="text-accent">{index}</span>
          <motion.span
            variants={{
              hidden: { scaleX: 0 },
              visible: {
                scaleX: 1,
                transition: { duration: 0.55, delay: 0.08, ease: CINEMATIC_EASE },
              },
            }}
            className="h-px w-8 origin-left bg-accent/60"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </motion.p>

        <div className="overflow-hidden pb-1">
          <motion.h2
            variants={{
              hidden: { opacity: 0, y: '65%' },
              visible: {
                opacity: 1,
                y: '0%',
                transition: { duration: 0.65, delay: 0.08, ease: CINEMATIC_EASE },
              },
            }}
            className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.75rem]"
          >
            {title}
          </motion.h2>
        </div>

        {description && (
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, delay: 0.16, ease: CINEMATIC_EASE },
              },
            }}
            className="mt-4 max-w-xl text-base text-text-secondary"
          >
            {description}
          </motion.p>
        )}
      </div>

      {aside && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, delay: 0.18, ease: CINEMATIC_EASE },
            },
          }}
          className="shrink-0"
        >
          {aside}
        </motion.div>
      )}

      {/* Animated hairline divider */}
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: 0.75, delay: 0.12, ease: CINEMATIC_EASE },
          },
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-border"
      />
    </motion.div>
  )
}
