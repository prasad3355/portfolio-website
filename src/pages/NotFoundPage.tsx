import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Prasad Swain',
    description: 'The requested page could not be found.',
  })

  return (
    <section className="section-padding">
      <div className="container-shell flex flex-col items-start">
        <p className="mb-3 font-mono text-sm font-medium text-accent">404</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Page not found</h1>
        <p className="mt-3 max-w-md text-text-secondary">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-colors hover:bg-accent-hover"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Return Home
        </Link>
      </div>
    </section>
  )
}
