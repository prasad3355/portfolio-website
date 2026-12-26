import { motion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { SocialGlyph } from '@/components/ui/SocialGlyph'
import { MOTION_EASE } from '@/components/ui/motion'

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle ambient accent glow with very slow drift */}
      <motion.div
        aria-hidden="true"
        initial={{ x: 0, y: 0 }}
        animate={{ x: [0, 18, 0], y: [0, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 left-1/2 h-[34rem] w-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.14),transparent_65%)] blur-2xl"
      />
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
      />

      <div className="container-shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: MOTION_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/80 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary"
          >
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.role}</span>
            <span className="text-border-strong">/</span>
            <span className="text-text-muted">AI &amp; Web</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.06, ease: MOTION_EASE }}
            className="text-5xl font-bold tracking-[-0.035em] text-text-primary sm:text-6xl lg:text-[4.75rem]"
          >
            {profile.firstName}{' '}
            <span className="text-text-secondary">{profile.lastName}</span>
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.12, ease: MOTION_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18, ease: MOTION_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: MOTION_EASE }}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-colors duration-150 hover:bg-accent-hover"
            >
              <span>View Projects</span>
              <ArrowDownRight
                size={17}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: MOTION_EASE }}
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-6 py-3 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-text-secondary hover:bg-surface-elevated"
            >
              <span>Get in Touch</span>
              <ArrowUpRight
                size={16}
                className="text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.24, ease: MOTION_EASE }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-border pt-6"
          >
            <div className="flex items-center gap-2.5">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.kind === 'email' ? undefined : '_blank'}
                  rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/60 text-text-secondary transition-all duration-150 hover:-translate-y-0.5 hover:border-accent-border hover:bg-accent-soft hover:text-accent active:scale-95"
                >
                  <SocialGlyph kind={social.kind} size={17} />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted sm:text-sm">
              <MapPin size={14} className="text-accent" aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 1, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: MOTION_EASE }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md lg:justify-self-end"
        >
          <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface p-2 shadow-[0_30px_80px_-25px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-surface-elevated">
              <img
                src={profile.avatar}
                alt={profile.avatarAlt}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/55 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Google Campus Ambassador
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-text-primary">
                    {profile.education.institution}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Subtle decorative corner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2.5 -top-2.5 h-16 w-16 rounded-tr-2xl border-r-2 border-t-2 border-accent/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-16 w-16 rounded-bl-2xl border-b-2 border-l-2 border-border-strong"
          />
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#projects"
        aria-label="Scroll to Featured Projects"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-text-muted transition-colors duration-150 hover:text-accent lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  )
}
