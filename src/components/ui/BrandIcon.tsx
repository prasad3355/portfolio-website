import type { SimpleIcon } from 'simple-icons'

interface BrandIconProps {
  icon: SimpleIcon
  size?: number
  color?: string
  className?: string
  title?: string
}

export function BrandIcon({
  icon,
  size = 20,
  color = 'currentColor',
  className = '',
  title,
}: BrandIconProps) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={color}
      className={className}
      aria-label={title ?? icon.title}
    >
      <title>{title ?? icon.title}</title>
      <path d={icon.path} />
    </svg>
  )
}
