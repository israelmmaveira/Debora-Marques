import type { ReactNode } from 'react'
import type { Accent } from '../data/portfolio'

const variants: Record<Accent, string> = {
  blue: 'bg-gradient-to-br from-brandBlue via-brandBlue to-brandBlue-deep shadow-icon-blue text-white',
  green: 'bg-gradient-to-br from-brandGreen via-brandGreen to-brandGreen-deep shadow-icon-green text-white',
  red: 'bg-gradient-to-br from-brandRed via-brandRed to-brandRed-deep shadow-icon-red text-white',
  yellow: 'bg-gradient-to-br from-brandYellow via-brandYellow to-[#ffb703] shadow-icon-yellow text-ink',
}

const sizes = {
  sm: 'h-11 w-11 rounded-2xl [&_svg]:h-5 [&_svg]:w-5',
  md: 'h-14 w-14 rounded-[1.2rem] [&_svg]:h-7 [&_svg]:w-7',
  lg: 'h-16 w-16 rounded-[1.4rem] [&_svg]:h-8 [&_svg]:w-8',
} as const

interface MaximalistIconProps {
  variant: Accent
  size?: keyof typeof sizes
  children: ReactNode
  className?: string
}

/**
 * Container "3D maximalista" usado em todo o site:
 * squircle com gradiente, brilho interno e sombra colorida.
 */
export function MaximalistIcon({
  variant,
  size = 'md',
  children,
  className = '',
}: MaximalistIconProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-white/20 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <span className="absolute -bottom-3 -right-3 h-10 w-10 rounded-full bg-white/15" />
      <span className="absolute -left-4 -top-4 h-7 w-7 rounded-full bg-white/10" />
      <span className="absolute inset-x-2 top-1 h-1/3 rounded-full bg-white/15 blur-[6px]" />
      <span className="relative z-10 flex items-center justify-center">{children}</span>
    </span>
  )
}
