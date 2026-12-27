import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ExternalLink, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siGithub } from 'simple-icons'
import {
  projects,
  type ProjectItem,
  type ProjectStatus,
  type ProjectTech,
} from '@/data/projects'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TiltCard } from '@/components/ui/TiltCard'
import { CINEMATIC_EASE, MOTION_EASE } from '@/components/ui/motion'

function statusClasses(status: ProjectStatus) {
  switch (status) {
    case 'Completed':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
    case 'Open Source':
      return 'border-sky-500/30 bg-sky-500/10 text-sky-300'
    case 'Active Development (MVP)':
      return 'border-accent-border bg-accent-soft text-accent'
  }
}

function PythonMiniMark({ size = 14 }: { size?: number }) {
  return (
    <svg role="img" viewBox="0 0 24 24" width={size} height={size} aria-label="Python">
      <title>Python</title>
      <path
        fill="#3776AB"
        d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85c.578 0 1.046.47 1.046 1.052 0 .581-.468 1.051-1.046 1.051-.579 0-1.046-.47-1.046-1.051 0-.582.467-1.052 1.046-1.052z"
      />
      <path
        fill="#FFD43B"
        d="M12.087 24c6.093 0 5.712-2.656 5.712-2.656l-.007-2.752h-5.814v-.826h8.123S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.087 24zm3.206-1.85a1.049 1.049 0 0 1-1.046-1.052c0-.581.467-1.051 1.046-1.051.578 0 1.046.47 1.046 1.051 0 .582-.468 1.052-1.046 1.052z"
      />
    </svg>
  )
}

function TechBadge({ tech }: { tech: ProjectTech }) {
  const brandColor = tech.color ?? `#${tech.icon.hex}`

  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/70 px-3 py-1.5 text-xs font-medium text-text-primary">
      {tech.twoTonePython ? (
        <PythonMiniMark size={14} />
      ) : tech.lightBadge ? (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-white/95 p-[2px]">
          <BrandIcon icon={tech.icon} size={12} color={brandColor} title={tech.name} />
        </span>
      ) : (
        <BrandIcon icon={tech.icon} size={14} color={brandColor} title={tech.name} />
      )}
      <span>{tech.name}</span>
    </li>
  )
}

function ProjectActions({ project }: { project: ProjectItem }) {
  if (!project.liveUrl && !project.codeUrl && !project.caseStudyUrl) {
    return null
  }

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      {project.caseStudyUrl && (
        <Link
          to={project.caseStudyUrl}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-bg transition-colors duration-150 hover:bg-accent-hover"
        >
          <span>Explore Case Study</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-accent-border bg-accent-soft px-5 py-2.5 text-xs font-semibold text-accent transition-colors duration-150 hover:bg-accent hover:text-bg"
        >
          <ExternalLink size={14} aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      )}
      {project.codeUrl && !project.isPrivate && (
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-elevated px-5 py-2.5 text-xs font-medium text-text-primary transition-colors duration-150 hover:border-accent-border hover:text-accent"
        >
          <BrandIcon icon={siGithub} size={14} title="GitHub" />
          <span>GitHub Repository</span>
        </a>
      )}
      {project.isPrivate && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3.5 py-2 font-mono text-[11px] text-text-muted">
          <Lock size={12} className="text-text-muted" aria-hidden="true" />
          Private Repository
        </span>
      )}
    </div>
  )
}

function FeaturedShowcaseCard({
  project,
  reverse = false,
}: {
  project: ProjectItem
  reverse?: boolean
}) {
  const isPrimary = project.tier === 'primary'
  const [activeShot, setActiveShot] = useState(0)
  const gallery = project.gallery ?? [
    { src: project.image, alt: project.imageAlt, label: project.title },
  ]
  const currentShot = gallery[activeShot] ?? gallery[0]

  return (
    <TiltCard maxTilt={2.6} className="rounded-3xl">
      <article
        className={`group grid overflow-hidden rounded-3xl border bg-surface transition-all duration-200 hover:shadow-[0_24px_65px_-28px_rgba(249,115,22,0.18)] lg:grid-cols-12 ${
          isPrimary
            ? 'border-accent-border/80 hover:border-accent'
            : 'border-border-strong hover:border-accent-border/70'
        }`}
      >
      {/* Visual Preview & Optional Gallery Selector */}
      <div
        className={`flex flex-col gap-3 p-4 sm:p-5 lg:col-span-7 lg:p-6 ${
          reverse ? 'lg:order-2' : ''
        }`}
      >
        {project.caseStudyUrl ? (
          <Link
            to={project.caseStudyUrl}
            aria-label={`Explore ${project.title} case study`}
            className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-bg transition-colors duration-200 hover:border-accent-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={currentShot.src}
                src={currentShot.src}
                alt={currentShot.alt}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain transition-transform duration-300 ease-out hover:scale-[1.02]"
              />
            </AnimatePresence>
          </Link>
        ) : project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo in a new tab`}
            className="relative block aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-bg transition-colors duration-200 hover:border-accent-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain transition-transform duration-300 ease-out hover:scale-[1.02]"
            />
          </a>
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-bg">
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        )}

        {gallery.length > 1 && (
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={`${project.title} screenshots`}>
            {gallery.map((shot, index) => {
              const selected = index === activeShot
              return (
                <button
                  key={shot.label}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveShot(index)}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors duration-150 ${
                    selected
                      ? 'border-accent-border bg-accent-soft text-accent'
                      : 'border-border bg-bg/50 text-text-muted hover:border-border-strong hover:text-text-secondary'
                  }`}
                >
                  {shot.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={`flex flex-col justify-center px-6 pb-7 pt-2 sm:px-8 sm:pb-8 lg:col-span-5 lg:py-8 ${
          reverse ? 'lg:order-1 lg:pr-4' : 'lg:pl-2'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-accent">{project.index}</span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusClasses(project.status)}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-accent">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
          {project.summary}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2 text-xs leading-relaxed text-text-secondary sm:text-[0.8125rem]">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <TechBadge key={tech.name} tech={tech} />
          ))}
        </ul>

        <ProjectActions project={project} />
      </div>
    </article>
    </TiltCard>
  )
}

function CompactProjectCard({ project }: { project: ProjectItem }) {
  return (
    <TiltCard maxTilt={2.2} className="rounded-2xl">
      <article className="group grid gap-6 overflow-hidden rounded-2xl border border-border bg-surface p-4 transition-all duration-200 hover:border-border-strong hover:shadow-[0_20px_50px_-28px_rgba(0,0,0,0.85)] sm:p-5 md:grid-cols-12 md:items-center">
      <div className="md:col-span-5">
        {project.caseStudyUrl ? (
          <Link
            to={project.caseStudyUrl}
            aria-label={`Explore ${project.title} case study`}
            className="block aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-elevated transition-colors duration-150 hover:border-accent-border"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-200 ease-out hover:scale-[1.02]"
            />
          </Link>
        ) : project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo in a new tab`}
            className="block aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-elevated transition-colors duration-150 hover:border-accent-border"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-200 ease-out hover:scale-[1.02]"
            />
          </a>
        ) : (
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-elevated">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="px-1 md:col-span-7 md:px-2">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-text-muted">
          <span className="font-mono text-accent">{project.index}</span>
          <span>{project.category}</span>
          {project.year && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="font-mono">{project.year}</span>
            </>
          )}
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusClasses(project.status)}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <TechBadge key={tech.name} tech={tech} />
          ))}
        </ul>

        <ProjectActions project={project} />
      </div>
    </article>
    </TiltCard>
  )
}

export function ProjectsSection() {
  const featuredProjects = projects.filter(
    (project) => project.tier === 'primary' || project.tier === 'secondary',
  )
  const additionalProjects = projects.filter(
    (project) => project.tier === 'compact',
  )

  return (
    <section id="projects" className="section-padding overflow-x-clip border-b border-border">
      <div className="container-shell">
        <SectionHeading
          index="01"
          eyebrow="Selected Work"
          title="Featured Projects"
          description="Commercial SaaS product work, open-source full-stack engineering, and applied computer vision."
        />

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              variant={idx === 0 ? 'left' : 'right'}
              delay={idx * 0.06}
            >
              <FeaturedShowcaseCard
                project={project}
                reverse={idx === 1}
              />
            </Reveal>
          ))}

          {additionalProjects.length > 0 && (
            <Reveal variant="scale" delay={0.08} className="pt-6">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
                className="mb-5 flex items-center gap-4"
              >
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
                  Earlier Work
                </span>
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </motion.div>
              <div className="space-y-5">
                {additionalProjects.map((project) => (
                  <CompactProjectCard key={project.id} project={project} />
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
