import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  italic?: string
  description?: string
  tone?: 'dark' | 'light'
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}

/** Cabeçalho editorial: sobrancelha + display + linha itálica. */
export function SectionHeading({
  eyebrow,
  title,
  italic,
  description,
  tone = 'light',
  align = 'left',
  as: Heading = 'h2',
  className = '',
}: SectionHeadingProps) {
  const onDark = tone === 'dark'

  return (
    <div
      className={`${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}
    >
      {eyebrow && (
        <span
          className={`eyebrow ${
            onDark ? 'border-white/25 bg-ink/15 text-white' : 'text-ink/70'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              onDark ? 'bg-brandYellow' : 'bg-brandBlue'
            }`}
          />
          {eyebrow}
        </span>
      )}

      <Heading
        className={`display-tight mt-4 text-3xl text-balance sm:text-4xl lg:text-5xl ${
          onDark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </Heading>

      {italic && (
        <p
          className={`mt-2 font-display text-lg italic leading-snug sm:text-xl ${
            onDark ? 'text-white' : 'text-brandBlue'
          }`}
        >
          {italic}
        </p>
      )}

      {description && (
        <p
          className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${
            onDark ? 'text-white' : 'text-ink/70'
          } ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
