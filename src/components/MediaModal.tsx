import type { ReactNode } from 'react'
import { Modal } from './Modal'

interface MediaModalProps {
  open: boolean
  onClose: () => void
  tag: string
  meta: string
  title: string
  description: string
  visual: ReactNode
  deliverables?: string[]
  visualClassName?: string
}

export function MediaModal({
  open,
  onClose,
  tag,
  meta,
  title,
  description,
  visual,
  deliverables,
  visualClassName = 'aspect-video',
}: MediaModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy="media-modal-title"
      panelClassName="max-w-2xl"
    >
      <div className={`relative w-full overflow-hidden bg-grad-night ${visualClassName}`}>
        {visual}
      </div>

      <div className="space-y-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 pr-10">
          <span className="rounded-full bg-brandYellow px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-ink">
            {tag}
          </span>
          <span className="font-mono text-xs text-ink/60">{meta}</span>
        </div>

        <h2
          id="media-modal-title"
          className="display-tight text-2xl text-ink sm:text-3xl"
        >
          {title}
        </h2>

        <p className="text-sm leading-relaxed text-ink/60">{description}</p>

        {deliverables && deliverables.length > 0 && (
          <div className="border-t border-ink/10 pt-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60">
              Entregáveis
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-semibold text-ink/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Modal>
  )
}
