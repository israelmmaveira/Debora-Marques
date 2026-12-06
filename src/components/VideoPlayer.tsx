import type { VideoItem } from '../data/portfolio'
import { asset } from '../lib/assets'
import { resolveVideoSource } from '../lib/media'
import { Play } from 'lucide-react'
import { GraphicSticker } from './GraphicSticker'

interface VideoPlayerProps {
  video: VideoItem
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const source = resolveVideoSource(video.videoUrl)

  if (source?.type === 'file') {
    return (
      <video
        src={asset(source.src)}
        controls
        autoPlay
        playsInline
        className="h-full w-full bg-ink object-contain"
      >
        Seu navegador não suporta a reprodução deste vídeo.
      </video>
    )
  }

  if (source?.type === 'embed') {
    return (
      <iframe
        src={source.src}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full border-0 bg-ink"
      />
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-grad-night p-6 text-center text-white">
      <GraphicSticker
        name="pattern"
        className="absolute -right-16 -top-16 w-64 rotate-12 opacity-15"
      />
      <div className="relative flex flex-col items-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-[1.6rem] bg-brandRed shadow-icon-red">
          <Play className="ml-1 h-9 w-9 text-white" fill="currentColor" strokeWidth={0} />
        </div>
        <p className="font-display text-xl font-extrabold">{video.title}</p>
        <p className="mt-1 font-mono text-xs text-white/70">
          {video.duration} • 4K • COLOR GRADING
        </p>
        <div className="mt-6 h-1.5 w-4/5 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-2/5 rounded-full bg-brandYellow" />
        </div>
        <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
          Preview • vídeo em breve
        </p>
      </div>
    </div>
  )
}
