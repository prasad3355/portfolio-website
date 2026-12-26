import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { MOTION_EASE, VIEWPORT_ONCE } from '@/components/ui/motion'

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
      initial={{ opacity: 1, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.38, ease: MOTION_EASE }}
      className="mb-12 flex flex-col gap-6 border-b border-border pb-8 md:mb-16 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-2xl">
        <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
          <span className="text-accent">{index}</span>
          <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-xl text-base text-text-secondary">
            {description}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </motion.div>
  )
}
