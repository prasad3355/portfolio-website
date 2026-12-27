import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { SocialGlyph } from '@/components/ui/SocialGlyph'
import { TiltCard } from '@/components/ui/TiltCard'
import { CINEMATIC_EASE, SPRING_SMOOTH } from '@/components/ui/motion'

function AnimatedCharacters({
  text,
  baseDelay = 0,
  charClassName = '',
  prefersReducedMotion = false,
}: {
  text: string
  baseDelay?: number
  charClassName?: string
  prefersReducedMotion?: boolean
}) {
  return (
    <span className="inline-flex">
      {text.split('').map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className={`inline-block ${charClassName}`}
          initial={
            prefersReducedMotion
              ? undefined
              : { opacity: 0, y: 16, rotateX: -30 }
          }
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.38,
            delay: baseDelay + idx * 0.032,
            ease: CINEMATIC_EASE,
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 36])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 18])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 56])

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
                  x: [-20, 32, -10, -20],
                  y: [-8, 20, 4, -8],
                  scale: [1, 1.07, 0.97, 1],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 left-1/2 h-[36rem] w-[62rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.2),transparent_64%)] blur-3xl will-change-transform"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [18, -26, 10, 18],
                  y: [12, -14, 8, 12],
                  opacity: [0.55, 0.95, 0.6, 0.55],
                }
          }
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 bottom-0 h-[24rem] w-[36rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.12),transparent_70%)] blur-3xl will-change-transform"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [-14, 22, -8, -14],
                  y: [10, -18, 6, 10],
                  opacity: [0.35, 0.65, 0.4, 0.35],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 bottom-12 h-[18rem] w-[28rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.08),transparent_72%)] blur-3xl will-change-transform"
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
          {/* Role pill */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.38, ease: CINEMATIC_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/80 px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 2.2, 1], opacity: [0.75, 0, 0.75] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inline-flex h-full w-full rounded-full bg-accent"
                />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{profile.role}</span>
            <span className="text-border-strong">/</span>
            <span className="text-text-muted">AI &amp; Web</span>
          </motion.div>

          {/* Character-staggered kinetic headline with subtle gradient shimmer on last name */}
          <h1
            aria-label={`${profile.firstName} ${profile.lastName}.`}
            style={{ perspective: 900 }}
            className="flex flex-wrap gap-x-[0.26em] text-5xl font-bold tracking-[-0.035em] text-text-primary sm:text-6xl lg:text-[4.75rem]"
          >
            <AnimatedCharacters
              text={profile.firstName}
              baseDelay={0.04}
              prefersReducedMotion={prefersReducedMotion}
            />
            <span className="inline-flex items-baseline">
              <motion.span
                className="inline-flex bg-[length:220%_100%] bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(105deg, #b0b0ba 0%, #f5f5f7 38%, #fb923c 55%, #b0b0ba 100%)',
                }}
                animate={
                  prefersReducedMotion
                    ? { backgroundPosition: '0% 50%' }
                    : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }
                }
                transition={{
                  duration: 7.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6,
                }}
              >
                <AnimatedCharacters
                  text={profile.lastName}
                  baseDelay={0.2}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? undefined : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ ...SPRING_SMOOTH, delay: 0.44 }}
                className="inline-block text-accent"
              >
                .
              </motion.span>
            </span>
          </h1>

          {/* Refined accent hairline separating name from summary */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28, ease: CINEMATIC_EASE }}
            className="mt-5 h-[2px] w-16 origin-left rounded-full bg-gradient-to-r from-accent via-accent/70 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.26, ease: CINEMATIC_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.34, ease: CINEMATIC_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.965 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg shadow-[0_12px_30px_-12px_rgba(249,115,22,0.75)] transition-colors duration-150 hover:bg-accent-hover"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
              />
              <span className="relative">View Projects</span>
              <ArrowDownRight
                size={17}
                className="relative transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.965 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-6 py-3 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-accent-border hover:bg-surface-elevated"
            >
              <span>Get in Touch</span>
              <ArrowUpRight
                size={16}
                className="text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.42, ease: CINEMATIC_EASE }}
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.34,
                    delay: 0.44 + idx * 0.05,
                    ease: CINEMATIC_EASE,
                  }}
                  whileHover={{ y: -3, scale: 1.06 }}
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

        {/* Portrait with smooth entrance, gentle float, hover zoom, and subtle 3D tilt */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: portraitY }}
          className="relative mx-auto w-full max-w-[270px] sm:max-w-[300px] lg:col-span-5 lg:max-w-[330px] lg:justify-self-end"
        >
          {/* Minimal floating editorial accent nodes */}
          {!prefersReducedMotion && (
            <>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -8, 0], opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -left-5 top-12 h-2 w-2 rounded-full bg-accent/80"
              />
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 7, 0], opacity: [0.35, 0.75, 0.35] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="pointer-events-none absolute -right-4 bottom-20 h-1.5 w-1.5 rounded-full bg-text-secondary/70"
              />
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -5, 0], x: [0, 3, 0], opacity: [0.3, 0.65, 0.3] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="pointer-events-none absolute left-10 -top-4 h-1.5 w-1.5 rounded-full bg-amber-300/70"
              />
            </>
          )}

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.58, delay: 0.14, ease: CINEMATIC_EASE }}
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            >
              <TiltCard maxTilt={3} className="group/portrait rounded-2xl">
                <div className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface p-2 shadow-[0_32px_85px_-28px_rgba(0,0,0,0.9)] transition-colors duration-200 group-hover/portrait:border-accent-border/70">
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-elevated">
                    <motion.img
                      src={profile.avatar}
                      alt={profile.avatarAlt}
                      initial={prefersReducedMotion ? undefined : { scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.72, delay: 0.16, ease: CINEMATIC_EASE }}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover/portrait:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/55 to-transparent"
                    />
                    <motion.div
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.42, delay: 0.4, ease: CINEMATIC_EASE }}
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
          </motion.div>

          {/* Subtle organically floating decorative corner brackets */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, 3, 0], y: [0, -3, 0] }
            }
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -right-2.5 -top-2.5 h-16 w-16 rounded-tr-2xl border-r-2 border-t-2 border-accent/65"
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [0, -3, 0], y: [0, 3, 0] }
            }
            transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-16 w-16 rounded-bl-2xl border-b-2 border-l-2 border-border-strong"
          />
        </motion.div>
      </div>

      {/* Refined scroll cue */}
      <motion.a
        href="#projects"
        aria-label="Scroll to Featured Projects"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.56, ease: CINEMATIC_EASE }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-text-muted transition-colors duration-150 hover:text-accent lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
          Scroll
        </span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  )
}
