import { motion } from 'framer-motion'
import { ArrowLeftRight } from 'lucide-react'
import { skillCategories, type SkillItem } from '@/data/skills'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  staggerContainer,
  staggerItemScale,
  VIEWPORT_ONCE,
} from '@/components/ui/motion'

function PythonMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-label="Python"
    >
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

function FigmaMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-label="Figma"
    >
      <title>Figma</title>
      <path fill="#0ACF83" d="M8.5 24A3.5 3.5 0 0 0 12 20.5V17H8.5a3.5 3.5 0 0 0 0 7z" />
      <path fill="#A259FF" d="M5 12a3.5 3.5 0 0 1 3.5-3.5H12v7H8.5A3.5 3.5 0 0 1 5 12z" />
      <path fill="#F24E1E" d="M5 3.5A3.5 3.5 0 0 1 8.5 0H12v7H8.5A3.5 3.5 0 0 1 5 3.5z" />
      <path fill="#FF7262" d="M12 0h3.5a3.5 3.5 0 0 1 0 7H12V0z" />
      <path fill="#1ABCFE" d="M19 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z" />
    </svg>
  )
}

function SkillLogo({ skill }: { skill: SkillItem }) {
  const brandColor = skill.color ?? (skill.icon ? `#${skill.icon.hex}` : 'currentColor')

  const glyph =
    skill.multiColor === 'python' ? (
      <PythonMark size={20} />
    ) : skill.multiColor === 'figma' ? (
      <FigmaMark size={20} />
    ) : skill.lucideGlyph === 'rest' ? (
      <ArrowLeftRight size={18} className="text-accent" aria-hidden="true" />
    ) : skill.icon ? (
      <BrandIcon icon={skill.icon} size={20} color={brandColor} title={skill.name} />
    ) : null

  return (
    <span
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
        skill.lightBadge
          ? 'border-white/15 bg-white/95'
          : 'border-border bg-surface'
      }`}
    >
      {glyph}
    </span>
  )
}

export function TechStackSection() {
  return (
    <section id="stack" className="section-padding border-b border-border">
      <div className="container-shell">
        <SectionHeading
          index="03"
          eyebrow="Capabilities"
          title="Tech Stack"
          description="Languages, frameworks, and tools I use across machine learning, web development, and software delivery."
        />

        <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
          {skillCategories.map((category, idx) => (
            <Reveal
              key={category.id}
              variant={idx % 2 === 0 ? 'up' : 'scale'}
              delay={idx * 0.05}
              className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-accent">{category.index}</p>
                <h3 className="mt-2 text-xl font-bold text-text-primary sm:text-2xl">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {category.description}
                </p>
              </div>

              <div className="lg:col-span-8">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
                >
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={staggerItemScale}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.16 }}
                      className="group flex items-center gap-3 rounded-xl border border-border bg-bg/60 px-3 py-2.5 transition-colors duration-150 hover:border-accent-border/60 hover:bg-surface-elevated"
                    >
                      <span className="transition-transform duration-200 group-hover:scale-110">
                        <SkillLogo skill={skill} />
                      </span>
                      <span className="truncate text-sm font-medium text-text-primary">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-muted">
                  {category.capabilities.map((capability) => (
                    <li key={capability} className="flex items-center gap-2">
                      <span
                        className="h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
