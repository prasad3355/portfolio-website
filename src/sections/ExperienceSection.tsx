import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { experiences } from '@/data/experience'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  })

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="section-padding overflow-x-clip border-b border-border">
      <div className="container-shell">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Roles & Internships"
          description="Practical experience across web development, machine learning, and campus tech leadership."
        />

        <div ref={timelineRef} className="relative space-y-6 pl-6 sm:pl-9">
          {/* Base timeline rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-px bg-border-strong"
          />
          {/* Scroll-driven orange timeline progress beam */}
          <motion.span
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY: lineScale }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-amber-300/70"
          />

          {experiences.map((item, idx) => (
            <Reveal
              key={item.id}
              variant="left"
              delay={idx * 0.07}
              className="relative"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-7 h-3.5 w-3.5 rounded-full border-2 border-bg sm:-left-9 ${
                  item.current
                    ? 'bg-accent shadow-[0_0_0_4px_rgba(249,115,22,0.2)]'
                    : 'bg-text-muted'
                }`}
              />
              {item.current && !prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -left-6 top-7 h-3.5 w-3.5 rounded-full bg-accent sm:-left-9"
                />
              )}

              <article className="rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_18px_45px_-28px_rgba(0,0,0,0.9)] sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-text-primary sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {item.current && (
                      <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        Current
                      </span>
                    )}
                    <span className="font-mono text-xs text-text-muted">
                      {item.duration}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-bg/50 px-2.5 py-1 font-mono text-[11px] text-text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
