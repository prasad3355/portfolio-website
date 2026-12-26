import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { insights } from '@/data/insights'
import { Reveal } from '@/components/ui/Reveal'
import { usePageMeta } from '@/hooks/usePageMeta'

export function InsightsPage() {
  usePageMeta({
    title: 'Tech Insights — Prasad Swain',
    description:
      'Technical articles and perspectives on AI, mobile computing, and emerging developer tools by Prasad Swain.',
  })

  return (
    <section className="section-padding">
      <div className="container-shell">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Home
        </Link>

        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Tech Insights
        </p>
        <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">
          Articles &amp; Perspectives
        </h1>
        <p className="mt-4 max-w-xl text-base text-text-secondary">
          Technical articles and notes on artificial intelligence, mobile
          computing, and emerging developer tools.
        </p>

        <Reveal className="mt-12 grid gap-6 md:grid-cols-3">
          {insights.map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-border bg-surface-elevated">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                  <span className="text-accent">{post.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold leading-snug text-text-primary">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                  {post.excerpt}
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-bg/60 px-2.5 py-0.5 font-mono text-[11px] text-text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
