import { Mail } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { BrandIcon } from '@/components/ui/BrandIcon'
import type { SocialLink } from '@/data/profile'

export function SocialGlyph({ kind, size = 18 }: { kind: SocialLink['kind']; size?: number }) {
  if (kind === 'github') {
    return <BrandIcon icon={siGithub} size={size} title="GitHub" />
  }

  if (kind === 'linkedin') {
    return (
      <svg
        role="img"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="currentColor"
        aria-label="LinkedIn"
      >
        <title>LinkedIn</title>
        <path d="M19 0H5C2.239 0 0 2.239 0 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5V5c0-2.761-2.238-5-5-5zM8 19H5V9h3v10zM6.5 7.732A1.75 1.75 0 1 1 6.5 4.23a1.75 1.75 0 0 1 0 3.502zM20 19h-3v-5.368c0-1.281-.024-2.929-1.786-2.929-1.788 0-2.062 1.396-2.062 2.838V19h-3V9h2.88v1.366h.041c.401-.76 1.38-1.561 2.841-1.561 3.038 0 3.6 2 3.6 4.6V19z" />
      </svg>
    )
  }

  return <Mail size={size} aria-hidden="true" />
}
