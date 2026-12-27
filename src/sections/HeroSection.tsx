import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { SocialGlyph } from '@/components/ui/SocialGlyph'
import { TiltCard } from '@/components/ui/TiltCard'
import { CINEMATIC_EASE, SPRING_SMOOTH } from '@/components/ui/motion'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 22])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 70])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden border-b border-border py-20 sm:py-28 lg:py-32"
    >
      {/* Multi-layered organic ambient glow */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [-24, 34, -12, -24],
                  y: [-10, 22, 6, -10],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 left-1/2 h-[36rem] w-[62rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.18),transparent_64%)] blur-3xl will-change-transform"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [20, -28, 12, 20],
                  y: [14, -16, 10, 14],
                  opacity: [0.55, 0.9, 0.6, 0.55],
                }
          }
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 bottom-0 h-[24rem] w-[36rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.1),transparent_70%)] blur-3xl will-change-transform"
        />
      </motion.div>

      {/* Architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]"
      />

      <div className="container-shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: contentY }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/80 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0.75] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inline-flex h-full w-full rounded-full bg-accent"
                />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{profile.role}</span>
            <span className="text-border-strong">/</span>
            <span className="text-text-muted">AI &amp; Web</span>
          </motion.div>

          {/* Masked word-by-word headline reveal */}
          <h1 className="flex flex-wrap gap-x-[0.26em] text-5xl font-bold tracking-[-0.035em] text-text-primary sm:text-6xl lg:text-[4.75rem]">
            <span className="overflow-hidden pb-1">
              <motion.span
                className="inline-block"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: CINEMATIC_EASE }}
              >
                {profile.firstName}
              </motion.span>
            </span>
            <span className="overflow-hidden pb-1">
              <motion.span
                className="inline-block text-text-secondary"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.18, ease: CINEMATIC_EASE }}
              >
                {profile.lastName}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ ...SPRING_SMOOTH, delay: 0.48 }}
                  className="inline-block text-accent"
                >
                  .
                </motion.span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: CINEMATIC_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: CINEMATIC_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-[0_10px_28px_-12px_rgba(249,115,22,0.7)] transition-colors duration-200 hover:bg-accent-hover"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">View Projects</span>
              <ArrowDownRight
                size={17}
                className="relative transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-6 py-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-text-secondary hover:bg-surface-elevated"
            >
              <span>Get in Touch</span>
              <ArrowUpRight
                size={16}
                className="text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text-primary"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.48, ease: CINEMATIC_EASE }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-border pt-6"
          >
            <div className="flex items-center gap-2.5">
              {profile.socials.map((social, idx) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.kind === 'email' ? undefined : '_blank'}
                  rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.5 + idx * 0.06,
                    ease: CINEMATIC_EASE,
                  }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/60 text-text-secondary transition-colors duration-150 hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                >
                  <SocialGlyph kind={social.kind} size={17} />
                </motion.a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted sm:text-sm">
              <MapPin size={14} className="text-accent" aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Portrait with 3D depth entrance, pointer tilt, and scroll parallax */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: portraitY }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md lg:justify-self-end"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.93, rotateY: -6 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: CINEMATIC_EASE }}
            style={{ transformPerspective: 1000 }}
          >
            <TiltCard maxTilt={5.5} className="rounded-2xl">
              <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface p-2 shadow-[0_32px_85px_-28px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-surface-elevated">
                  <motion.img
                    src={profile.avatar}
                    alt={profile.avatarAlt}
                    initial={{ scale: 1.07 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.05, delay: 0.18, ease: CINEMATIC_EASE }}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/55 to-transparent"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.52, ease: CINEMATIC_EASE }}
                    className="absolute inset-x-4 bottom-4 flex items-end justify-between"
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Google Campus Ambassador
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-text-primary">
                        {profile.education.institution}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Subtle organically floating decorative corner brackets */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 3, 0], y: [0, -4, 0] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-2.5 -top-2.5 h-16 w-16 rounded-tr-2xl border-r-2 border-t-2 border-accent/65"
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -3, 0], y: [0, 4, 0] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-16 w-16 rounded-bl-2xl border-b-2 border-l-2 border-border-strong"
          />
        </motion.div>
      </div>

      {/* Refined scroll cue */}
      <motion.a
        href="#projects"
        aria-label="Scroll to Featured Projects"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.72, ease: CINEMATIC_EASE }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-text-muted transition-colors duration-150 hover:text-accent lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
          Scroll
        </span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  )
}
