import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { VideoItem } from '../data/portfolio'
import { asset } from '../lib/assets'

interface ShowreelLightboxProps {
  open: boolean
  video: VideoItem
  onClose: () => void
}

/** Player do showreel em tela cheia, com vídeo horizontal e controles nativos. */
export function ShowreelLightbox({ open, video, onClose }: ShowreelLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open || !video.videoUrl) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Showreel em tela cheia"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black"
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Fechar showreel"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white shadow-xl backdrop-blur transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" strokeWidth={2.4} />
      </button>

      <video
        src={asset(video.videoUrl)}
        poster={asset(video.thumbUrl)}
        controls
        autoPlay
        playsInline
        className="h-full w-full object-cover"
      >
        Seu navegador não suporta a reprodução deste vídeo.
      </video>
    </div>
  )
}
