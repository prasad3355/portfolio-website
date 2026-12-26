import { GraduationCap } from 'lucide-react'
import { profile } from '@/data/profile'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function AboutSection() {
  return (
    <section id="about" className="section-padding border-b border-border">
      <div className="container-shell">
        <SectionHeading
          index="02"
          eyebrow="About"
          title="Background & Education"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-text-secondary sm:text-[1.0625rem]">
              {profile.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-border pt-8 sm:grid-cols-4">
              {profile.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-3xl font-bold tracking-tight text-text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            {/* Education Card */}
            <div className="rounded-2xl border border-border-strong bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-border/70">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                <GraduationCap size={20} aria-hidden="true" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Education
              </p>
              <h3 className="mt-2 text-lg font-bold text-text-primary">
                {profile.education.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-text-secondary">
                {profile.education.institution}
              </p>
              <p className="mt-3 inline-flex rounded-full border border-border bg-bg/60 px-3 py-1 font-mono text-[11px] text-text-secondary">
                {profile.education.progress}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border pt-4 text-xs">
                <span className="font-mono text-text-muted">
                  Graduation {profile.education.period.split('–')[1]?.trim() ?? profile.education.period}
                </span>
                <span className="font-mono font-semibold text-accent">
                  CGPA: {profile.education.cgpa}
                </span>
                <span className="font-mono text-text-muted">
                  {profile.education.location}
                </span>
              </div>
            </div>

            {/* Focus Areas */}
            <div className="grid gap-3 sm:grid-cols-2">
              {profile.specialties.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border bg-surface/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong"
                >
                  <h4 className="text-sm font-semibold text-text-primary">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
