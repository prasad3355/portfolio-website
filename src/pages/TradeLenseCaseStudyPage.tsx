import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { tradelenseCaseStudy } from '@/data/tradelense'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Reveal } from '@/components/ui/Reveal'
import { usePageMeta } from '@/hooks/usePageMeta'

function ArchitectureDiagram() {
  return (
    <div className="rounded-2xl border border-border-strong bg-bg/80 p-6 sm:p-8">
      <div className="grid gap-4 md:grid-cols-4 md:items-stretch">
        {/* Frontend */}
        <div className="flex flex-col rounded-xl border border-border-strong bg-surface p-4">
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
            <Monitor size={18} aria-hidden="true" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            Client Layer
          </p>
          <h4 className="mt-1 text-sm font-bold text-text-primary">
            React 19 + Vite
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
            TypeScript UI, Tailwind CSS 4, trade journal forms, human review
            screen, and client-side screenshot compression.
          </p>
        </div>

        {/* Backend */}
        <div className="relative flex flex-col rounded-xl border border-accent-border/70 bg-surface p-4">
          <ArrowRight
            size={16}
            className="hidden text-accent md:absolute md:-left-3 md:top-1/2 md:block md:-translate-y-1/2"
            aria-hidden="true"
          />
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
            <Server size={18} aria-hidden="true" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            API &amp; Domain Layer
          </p>
          <h4 className="mt-1 text-sm font-bold text-text-primary">
            Node.js + Express
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
            REST endpoints, Zod schema validation, decimal.js P/L calculations,
            and orchestration between database and AI extraction.
          </p>
        </div>

        {/* Database & Auth */}
        <div className="relative flex flex-col rounded-xl border border-border-strong bg-surface p-4">
          <ArrowRight
            size={16}
            className="hidden text-accent md:absolute md:-left-3 md:top-1/2 md:block md:-translate-y-1/2"
            aria-hidden="true"
          />
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Database size={18} aria-hidden="true" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            Data &amp; Auth
          </p>
          <h4 className="mt-1 text-sm font-bold text-text-primary">
            Supabase + Postgres
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
            User authentication, account-scoped PostgreSQL trade records, and
            private compressed screenshot storage.
          </p>
        </div>

        {/* AI Integration */}
        <div className="relative flex flex-col rounded-xl border border-border-strong bg-surface p-4">
          <ArrowRight
            size={16}
            className="hidden text-accent md:absolute md:-left-3 md:top-1/2 md:block md:-translate-y-1/2"
            aria-hidden="true"
          />
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-400">
            <Sparkles size={18} aria-hidden="true" />
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
            AI Extraction
          </p>
          <h4 className="mt-1 text-sm font-bold text-text-primary">
            Google Gemini API
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">
            Extracts candidate fields from chart screenshots. Results pass back
            for human review and Zod validation before saving.
          </p>
        </div>
      </div>

      {/* Data Flow Summary */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4 font-mono text-[11px] text-text-muted">
        <ShieldCheck size={14} className="text-accent" aria-hidden="true" />
        <span>Extraction flow:</span>
        <span className="text-text-secondary">Upload &amp; Compress</span>
        <span aria-hidden="true">&rarr;</span>
        <span className="text-text-secondary">Gemini Extract</span>
        <span aria-hidden="true">&rarr;</span>
        <span className="text-text-secondary">User Review &amp; Edit</span>
        <span aria-hidden="true">&rarr;</span>
        <span className="text-text-secondary">Zod Validate</span>
        <span aria-hidden="true">&rarr;</span>
        <span className="text-text-secondary">Save to PostgreSQL</span>
      </div>
    </div>
  )
}

export function TradeLenseCaseStudyPage() {
  const [activeScreenshot, setActiveScreenshot] = useState(0)
  const cs = tradelenseCaseStudy
  const currentShot = cs.screenshots[activeScreenshot] ?? cs.screenshots[0]

  usePageMeta({
    title: 'TradeLense Case Study — Prasad Swain',
    description:
      'Product and engineering case study for TradeLense, an AI-assisted trading journal and analytics SaaS independently designed and developed by Prasad Swain.',
  })

  return (
    <article className="pb-20">
      {/* 1. Product Introduction Header */}
      <section className="relative border-b border-border py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12),transparent_65%)] blur-2xl"
        />

        <div className="container-shell relative">
          <Link
            to="/#projects"
            className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors duration-150 hover:text-accent"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
              {cs.status}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[11px] text-text-secondary">
              <Lock size={11} aria-hidden="true" />
              {cs.repositoryNote}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-[-0.03em] text-text-primary sm:text-5xl lg:text-6xl">
            {cs.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-3 text-lg font-medium text-text-secondary sm:text-xl">
            {cs.subtitle}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-text-secondary">
            {cs.overview}
          </p>

          <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                Role
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                Independent Designer &amp; Developer
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                Scope
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                Full-Stack MVP &amp; AI Extraction Workflow
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
                Source Access
              </p>
              <p className="mt-1 text-sm font-medium text-text-primary">
                Private Commercial Repository
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-shell space-y-16 pt-14 sm:space-y-20 sm:pt-16">
        {/* 8. Interactive Screenshots & Product Walkthrough */}
        <Reveal>
          <section aria-labelledby="screenshots-heading">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Product Walkthrough
            </p>
            <h2
              id="screenshots-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              Screenshots &amp; Interface
            </h2>

            <div className="mt-6 overflow-hidden rounded-2xl border border-border-strong bg-surface p-3 sm:p-4">
              <div className="aspect-[16/9] overflow-hidden rounded-xl border border-border bg-bg">
                <img
                  src={currentShot.src}
                  alt={currentShot.alt}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-4 flex flex-col gap-2 px-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">
                    {currentShot.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {currentShot.caption}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-4 grid gap-3 sm:grid-cols-3"
              role="tablist"
              aria-label="TradeLense walkthrough screenshots"
            >
              {cs.screenshots.map((shot, idx) => {
                const selected = idx === activeScreenshot
                return (
                  <button
                    key={shot.title}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveScreenshot(idx)}
                    className={`flex flex-col overflow-hidden rounded-xl border text-left transition-colors duration-150 ${
                      selected
                        ? 'border-accent bg-accent-soft/40'
                        : 'border-border bg-surface hover:border-border-strong'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <span
                      className={`px-3 py-2 text-xs font-medium ${
                        selected ? 'text-accent' : 'text-text-secondary'
                      }`}
                    >
                      {shot.title}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        </Reveal>

        {/* 2. Problem Statement & 3. Product Solution */}
        <Reveal>
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                01 &middot; Problem Statement
              </p>
              <h2 className="mt-2 text-2xl font-bold text-text-primary">
                Why existing workflows fall short
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                {cs.problem.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-accent-border/60 bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                02 &middot; Product Solution
              </p>
              <h2 className="mt-2 text-2xl font-bold text-text-primary">
                Structured journaling with verified AI assistance
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                {cs.solution.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* 4. Core Features */}
        <Reveal>
          <section aria-labelledby="features-heading">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              03 &middot; Core Features (MVP)
            </p>
            <h2
              id="features-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              What the platform delivers
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cs.coreFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <CheckCircle2
                    size={18}
                    className="text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-base font-bold text-text-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 5. Architecture Overview */}
        <Reveal>
          <section aria-labelledby="architecture-heading">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              04 &middot; Architecture Overview
            </p>
            <h2
              id="architecture-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              Separated layers for clarity and safety
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-text-secondary sm:text-base">
              High-level request and data flow across frontend, Express API,
              Supabase/PostgreSQL storage, and Google Gemini extraction.
            </p>

            <div className="mt-6">
              <ArchitectureDiagram />
            </div>
          </section>
        </Reveal>

        {/* 6. Technology Stack */}
        <Reveal>
          <section aria-labelledby="tech-heading">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              05 &middot; Technology Stack
            </p>
            <h2
              id="tech-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              Built with modern, typed tooling
            </h2>

            <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface">
              {cs.techGroups.map((group) => (
                <div
                  key={group.group}
                  className="grid gap-4 p-5 sm:grid-cols-12 sm:items-center sm:p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-text-muted sm:col-span-4">
                    {group.group}
                  </p>
                  <ul className="flex flex-wrap gap-2.5 sm:col-span-8">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/70 px-3.5 py-1.5 text-xs font-medium text-text-primary"
                      >
                        {item.icon ? (
                          item.lightBadge ? (
                            <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-white/95 p-[2px]">
                              <BrandIcon
                                icon={item.icon}
                                size={12}
                                color={`#${item.icon.hex}`}
                                title={item.name}
                              />
                            </span>
                          ) : (
                            <BrandIcon
                              icon={item.icon}
                              size={14}
                              color={`#${item.icon.hex}`}
                              title={item.name}
                            />
                          )
                        ) : (
                          <Layers size={13} className="text-accent" aria-hidden="true" />
                        )}
                        <span>{item.name}</span>
                        {item.note && (
                          <span className="text-[11px] text-text-muted">
                            ({item.note})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 7. Important Engineering Decisions */}
        <Reveal>
          <section aria-labelledby="engineering-heading">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              06 &middot; Engineering Decisions
            </p>
            <h2
              id="engineering-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
            >
              Key Engineering Decisions
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-text-secondary sm:text-base">
              Key technical decisions behind TradeLense&apos;s architecture, data
              integrity, security, and AI workflow.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {cs.engineeringHighlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface p-5 sm:p-6"
                >
                  <span className="font-mono text-xs text-accent">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 9. Current Development Status & 10. Role & Contributions */}
        <Reveal>
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                07 &middot; Development Status
              </p>
              <h2 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">
                Current MVP scope
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-secondary">
                {cs.currentStatus.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                08 &middot; Role &amp; Contributions
              </p>
              <h2 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">
                {cs.role}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-text-secondary">
                {cs.contributions.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* Closing Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-accent-border hover:text-accent"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Projects
          </Link>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-colors duration-150 hover:bg-accent-hover"
          >
            Discuss TradeLense
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
