import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import type { VideoItem } from '../data/portfolio'
import { asset } from '../lib/assets'
import { ReelUiOverlay } from './ReelUiOverlay'

interface PhoneMockupProps {
  reel: VideoItem
  index: number
  onOpen: () => void
  tone?: 'dark' | 'light'
  className?: string
}

/** Mockup de celular recortado da referência, com sombra de contato e piso. */
export function PhoneMockup({
  reel,
  index,
  onOpen,
  tone = 'light',
  className = '',
}: PhoneMockupProps) {
  const onDark = tone === 'dark'
  const hasVideoPreview = Boolean(reel.previewVideoUrl && reel.previewFrameUrl)
  const [videoActive, setVideoActive] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )
  const mediaRef = useRef<HTMLSpanElement>(null)
  const frame = reel.previewFrame
  const frameAspect = frame?.aspect ?? '527 / 1101'
  const screen = frame?.screen ?? {
    left: '5.1%',
    top: '3.6%',
    width: '89.8%',
    height: '92.8%',
    radius: '9.5% / 4.75%',
  }

  useEffect(() => {
    if (!hasVideoPreview || videoActive) return

    const element = mediaRef.current
    if (!element) return

    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVideoActive(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [hasVideoPreview, videoActive])

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative flex w-full flex-col items-center text-left ${className}`}
    >
      <span className="sr-only">Abrir reel</span>
      <span ref={mediaRef} className="relative block w-full max-w-[220px]">
        <span
          aria-hidden="true"
          className={`absolute -bottom-1 left-1/2 h-4 w-1/2 -translate-x-1/2 rounded-[50%] blur-lg transition-all duration-500 group-hover:w-2/3 ${
            onDark ? 'bg-black/45' : 'bg-ink/35'
          }`}
        />
        {hasVideoPreview ? (
          <span
            className="relative block w-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.015]"
            style={{ aspectRatio: frameAspect }}
          >
            <span
              className="absolute overflow-hidden bg-ink"
              style={{
                left: screen.left,
                top: screen.top,
                width: screen.width,
                height: screen.height,
                borderRadius: screen.radius,
              }}
            >
              {videoActive ? (
                <video
                  src={asset(reel.previewVideoUrl)}
                  poster={
                    reel.previewPosterUrl ? asset(reel.previewPosterUrl) : undefined
                  }
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="pointer-events-none h-full w-full object-cover"
                />
              ) : reel.previewPosterUrl ? (
                <img
                  src={asset(reel.previewPosterUrl)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : null}
              <ReelUiOverlay />
            </span>
            <img
              src={asset(reel.previewFrameUrl)}
              alt=""
              loading="eager"
              decoding="async"
              className="mockup-shadow absolute inset-0 h-full w-full object-contain"
            />
          </span>
        ) : (
          <img
            src={asset(reel.thumbUrl)}
            alt=""
            loading="eager"
            decoding="async"
            className="mockup-shadow relative w-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.015]"
          />
        )}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white/90 text-brandRed opacity-0 shadow-xl backdrop-blur transition-all duration-300 group-hover:opacity-100"
        >
          <Play className="ml-0.5 h-5 w-5" fill="currentColor" strokeWidth={0} />
        </span>
      </span>

      <span className="mt-6 flex w-full items-start justify-between gap-2 px-1">
        <span className="min-w-0">
          <span
            className={`block text-[10px] font-bold uppercase tracking-[0.2em] ${
              onDark ? 'text-white' : 'text-ink/80'
            }`}
          >
            Reel {String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={`mt-1 block font-display text-sm font-bold leading-tight ${
              onDark ? 'text-white' : 'text-ink'
            }`}
          >
            {reel.title}
          </span>
        </span>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
            onDark
              ? 'border-white/30 text-white'
              : 'border-ink/20 text-ink/80'
          }`}
        >
          {reel.duration}
        </span>
      </span>
    </button>
  )
}
