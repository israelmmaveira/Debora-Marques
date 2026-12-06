import {
  Check,
  ChevronDown,
  Maximize2,
  Minus,
  MoreHorizontal,
  Pause,
  SkipBack,
  SkipForward,
} from 'lucide-react'

/**
 * Máscara de interface de reel sobre os vídeos do mockup:
 * status bar, legendas, barra de progresso e controles.
 */
export function ReelUiOverlay() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 text-white"
    >
      <span className="absolute left-[4.5%] top-[2.8%] flex aspect-square w-[8.5%] items-center justify-center rounded-full border border-white/80 bg-black/10 shadow-[0_1px_4px_rgba(0,0,0,0.35)] backdrop-blur-[1px]">
        <ChevronDown className="h-[52%] w-[52%]" strokeWidth={2.4} />
      </span>
      <span className="absolute left-1/2 top-[3.1%] h-[1.1%] w-[38%] -translate-x-1/2 rounded-full bg-white/90 shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
      <span className="absolute right-[4.5%] top-[2.8%] flex aspect-square w-[8.5%] items-center justify-center rounded-full border border-white/80 bg-black/10 shadow-[0_1px_4px_rgba(0,0,0,0.35)] backdrop-blur-[1px]">
        <MoreHorizontal className="h-[52%] w-[52%]" strokeWidth={2.4} />
      </span>

      <span className="absolute bottom-[21%] left-[4.5%] h-[1.2%] w-[52%] rounded-full bg-white/90 shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
      <span className="absolute bottom-[18.2%] left-[4.5%] h-[1%] w-[38%] rounded-full bg-white/70 shadow-[0_1px_3px_rgba(0,0,0,0.2)]" />
      <span className="absolute bottom-[17.4%] right-[4.5%] flex aspect-square w-[8.5%] items-center justify-center rounded-full border border-white/80 bg-black/10 shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
        <Check className="h-[52%] w-[52%]" strokeWidth={2.8} />
      </span>
      <span className="absolute inset-x-[4.5%] bottom-[13.2%] h-[0.55%] rounded-full bg-white/60 shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />

      <span className="absolute inset-x-[4.5%] bottom-[3.6%] flex items-center justify-between">
        <Maximize2
          className="h-3 w-3 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
          strokeWidth={2.2}
        />
        <SkipBack
          className="h-3.5 w-3.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
          strokeWidth={2}
        />
        <span className="flex aspect-square w-[13%] items-center justify-center rounded-full bg-white shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
          <Pause
            className="h-[42%] w-[42%] text-ink"
            fill="currentColor"
            strokeWidth={0}
          />
        </span>
        <SkipForward
          className="h-3.5 w-3.5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
          strokeWidth={2}
        />
        <span className="flex aspect-square w-[8.5%] items-center justify-center rounded-full border border-white/80 bg-black/10">
          <Minus className="h-[52%] w-[52%]" strokeWidth={2.4} />
        </span>
      </span>
    </span>
  )
}
