import { HeroSection } from '@/sections/HeroSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { AboutSection } from '@/sections/AboutSection'
import { TechStackSection } from '@/sections/TechStackSection'
import { ExperienceSection } from '@/sections/ExperienceSection'
import { InsightsSection } from '@/sections/InsightsSection'
import { ContactSection } from '@/sections/ContactSection'
import { usePageMeta } from '@/hooks/usePageMeta'

export function HomePage() {
  usePageMeta({
    title: 'Prasad Swain — Software Developer & AI/ML Engineer',
    description:
      'Portfolio of Prasad Swain, featuring TradeLense (AI-assisted trading journal SaaS), JobTrack (MERN), and applied computer vision work.',
  })

  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <TechStackSection />
      <ExperienceSection />
      <InsightsSection />
      <ContactSection />
    </>
  )
}
