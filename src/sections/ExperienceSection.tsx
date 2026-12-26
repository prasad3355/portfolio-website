import { experiences } from '@/data/experience'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding border-b border-border">
      <div className="container-shell">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Roles & Internships"
          description="Practical experience across web development, machine learning, and campus tech leadership."
        />

        <div className="relative space-y-6 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-border-strong sm:pl-9">
          {experiences.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-7 h-3.5 w-3.5 rounded-full border-2 border-bg sm:-left-9 ${
                  item.current
                    ? 'bg-accent shadow-[0_0_0_4px_rgba(249,115,22,0.18)]'
                    : 'bg-text-muted'
                }`}
              />

              <article className="rounded-2xl border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong sm:p-7">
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
