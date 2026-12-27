import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { Reveal } from '@/components/ui/Reveal'
import { SocialGlyph } from '@/components/ui/SocialGlyph'
import { CINEMATIC_EASE } from '@/components/ui/motion'

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="contact" className="section-padding">
      <div className="container-shell">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { x: [0, -24, 0], y: [0, 18, 0], scale: [1, 1.1, 1] }
              }
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.22),transparent_70%)] blur-2xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                  <span className="text-accent">06</span>
                  <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                  <span>Contact</span>
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
                  Let&apos;s build something{' '}
                  <span className="text-accent">meaningful</span>.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
                  Open to software engineering internships, collaborative projects,
                  and conversations around AI/ML and modern web development.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <motion.a
                    href={`mailto:${profile.email}?subject=Let's%20Connect`}
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-[0_10px_28px_-12px_rgba(249,115,22,0.7)] transition-colors duration-200 hover:bg-accent-hover"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                    <span className="relative">Send an Email</span>
                    <ArrowUpRight
                      size={16}
                      className="relative transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                  <span className="inline-flex items-center gap-2 text-sm text-text-muted">
                    <MapPin size={15} className="text-accent" aria-hidden="true" />
                    {profile.location}
                  </span>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                {profile.socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.kind === 'email' ? undefined : '_blank'}
                    rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
                    className="group flex items-center justify-between rounded-xl border border-border bg-bg/60 px-4 py-3.5 transition-colors duration-150 hover:border-accent-border hover:bg-surface-elevated"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors duration-150 group-hover:border-accent-border group-hover:text-accent">
                        <SocialGlyph kind={social.kind} size={16} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">
                          {social.label}
                        </p>
                        <p className="font-mono text-xs text-text-muted">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-text-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
