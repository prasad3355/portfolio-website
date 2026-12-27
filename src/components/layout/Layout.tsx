import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { profile } from '@/data/profile'
import { SocialGlyph } from '@/components/ui/SocialGlyph'
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar'
import { MOTION_EASE } from '@/components/ui/motion'

const sectionNav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Insights', href: '/#insights' },
]

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-border bg-bg/90 backdrop-blur-xl'
            : 'border-transparent bg-bg/60 backdrop-blur-md'
        }`}
      >
        <ScrollProgressBar />
        <nav
          aria-label="Primary navigation"
          className="container-shell flex h-[4.25rem] items-center justify-between"
        >
          <Link
            to="/"
            className="font-heading text-lg font-semibold tracking-tight text-text-primary transition-opacity duration-150 hover:opacity-85"
          >
            {profile.firstName}
            <span className="text-accent">.</span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {sectionNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative py-1 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-text-primary"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
            <li>
              <a
                href="/#contact"
                className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-4 py-1.5 text-sm font-medium text-accent transition-all duration-150 hover:bg-accent hover:text-bg active:scale-[0.97]"
              >
                Contact
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-primary transition-colors duration-150 hover:border-border-strong hover:bg-surface active:scale-[0.96] md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="overflow-hidden border-t border-border bg-surface md:hidden"
            >
              <ul className="container-shell flex flex-col gap-1 py-4">
                {sectionNav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block rounded-md px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors duration-150 hover:bg-surface-elevated hover:text-text-primary"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href="/#contact"
                    className="block rounded-full bg-accent px-4 py-2.5 text-center text-sm font-semibold text-bg transition-all duration-150 hover:bg-accent-hover active:scale-[0.98]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-surface/50 py-10">
        <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-base font-semibold text-text-primary">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-text-muted">
              {profile.tagline} &middot; {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <NavLink
              to="/insights"
              className="text-sm text-text-secondary transition-colors duration-150 hover:text-accent"
            >
              Insights
            </NavLink>
            <div className="h-4 w-px bg-border-strong" aria-hidden="true" />
            <div className="flex items-center gap-3">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.kind === 'email' ? undefined : '_blank'}
                  rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-all duration-150 hover:-translate-y-0.5 hover:border-accent-border hover:bg-accent-soft hover:text-accent active:scale-95"
                >
                  <SocialGlyph kind={social.kind} size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="container-shell mt-8 border-t border-border pt-6 text-xs text-text-muted">
          &copy; {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </div>
      </footer>
    </div>
  )
}
