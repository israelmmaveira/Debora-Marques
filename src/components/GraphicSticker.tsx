import type { StickerName } from '../data/portfolio'
import { asset } from '../lib/assets'

const sources: Record<StickerName, string> = {
  spiral: '/brand/spiral.png',
  eye: '/brand/eye.png',
  sun: '/brand/sun.png',
  flower: '/brand/flower.png',
  lips: '/brand/lips.png',
  pattern: '/brand/pattern.webp',
}

interface GraphicStickerProps {
  name: StickerName
  className?: string
  rotate?: number
  alt?: string
}

/** Elemento gráfico maximalista recolorido com a paleta da marca. */
export function GraphicSticker({ name, className = '', rotate = 0, alt }: GraphicStickerProps) {
  return (
    <img
      src={asset(sources[name])}
      alt={alt ?? ''}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      loading="lazy"
      decoding="async"
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
      className={`pointer-events-none select-none object-contain ${className}`}
    />
  )
}
