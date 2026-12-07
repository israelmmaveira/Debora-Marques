import type { DesignProject } from '../data/portfolio'
import { GraphicSticker } from './GraphicSticker'
import { asset } from '../lib/assets'

const palettes: Record<
  DesignProject['cover']['accent'],
  { background: string; text: string; chip: string; ring: string }
> = {
  blue: {
    background: 'bg-grad-deep',
    text: 'text-white',
    chip: 'bg-white/15 text-white/80',
    ring: 'border-white/20',
  },
  green: {
    background: 'bg-brandGreen',
    text: 'text-white',
    chip: 'bg-white/15 text-white/80',
    ring: 'border-white/20',
  },
  red: {
    background: 'bg-grad-solar',
    text: 'text-white',
    chip: 'bg-ink/15 text-ink/80',
    ring: 'border-ink/20',
  },
  yellow: {
    background: 'bg-brandYellow',
    text: 'text-ink',
    chip: 'bg-ink/10 text-ink/70',
    ring: 'border-ink/20',
  },
}

interface ProjectCoverProps {
  project: DesignProject
  className?: string
}

/** Capa do projeto: imagem de fundo suave + adesivo opcional e metadados. */
export function ProjectCover({ project, className = 'aspect-[4/3]' }: ProjectCoverProps) {
  const palette = palettes[project.cover.accent]
  const hasImage = Boolean(project.coverUrl)

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${palette.background} ${palette.text} ${className}`}
    >
      {hasImage ? (
        <>
          <img
            src={asset(project.coverUrl)}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          {project.cover.showSticker && (
            <GraphicSticker
              name={project.cover.sticker}
              rotate={-8}
              className="relative z-[1] w-[20%] drop-shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105"
            />
          )}
        </>
      ) : (
        <>
          <span aria-hidden="true" className="paper-grid absolute inset-0 opacity-20" />
          <span
            aria-hidden="true"
            className={`absolute h-[78%] w-[78%] rounded-full border ${palette.ring}`}
          />
          <GraphicSticker
            name={project.cover.sticker}
            rotate={-8}
            className={`relative w-[58%] drop-shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105 ${
              project.cover.sticker === 'lips' ? 'w-[68%]' : ''
            }`}
          />
        </>
      )}

      <span
        className={`absolute left-5 top-5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur ${palette.chip}`}
      >
        {project.coverPeriod}
      </span>
      <span className="absolute bottom-5 left-5 font-display text-2xl font-extrabold uppercase leading-none tracking-tight sm:text-3xl">
        {project.cover.label}
      </span>
    </div>
  )
}
