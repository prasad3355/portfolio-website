import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { insights } from '@/data/insights'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function InsightsSection() {
  return (
    <section id="insights" className="section-padding border-b border-border">
      <div className="container-shell">
        <SectionHeading
          index="05"
          eyebrow="Writing"
          title="Tech Insights"
          description="Notes and perspectives on artificial intelligence, mobile computing, and emerging developer tools."
          aside={
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-accent-border hover:text-accent"
            >
              <span>All Insights</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {insights.map((post, idx) => (
            <Reveal key={post.slug} variant="scale" delay={idx * 0.08}>
              <Link
                to="/insights"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:bg-surface-elevated/60 hover:shadow-[0_22px_50px_-28px_rgba(0,0,0,0.9)]"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-border bg-surface-elevated">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                    <span className="text-accent">{post.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary transition-colors duration-150 group-hover:text-accent">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {post.excerpt}
                  </p>

                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-medium text-text-primary transition-colors duration-150 group-hover:text-accent">
                    View in Insights
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
