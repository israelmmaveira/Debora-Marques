import { useState } from 'react'
import { Play } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { MediaModal } from '../components/MediaModal'
import { VideoPlayer } from '../components/VideoPlayer'
import { SectionHeading } from '../components/SectionHeading'
import { PhoneMockup } from '../components/PhoneMockup'
import { GraphicSticker } from '../components/GraphicSticker'
import { ContactBanner } from '../components/ContactBanner'
import { ShowreelLightbox } from '../components/ShowreelLightbox'
import { showreel, videoSectors } from '../data/portfolio'
import { asset } from '../lib/assets'
import type { SectorBackground, StickerName, VideoItem } from '../data/portfolio'

const sectorStyles: Record<
  SectorBackground,
  {
    section: string
    tone: 'dark' | 'light'
    sticker: StickerName
    stickerClass: string
    chip: string
  }
> = {
  blue: {
    section: 'bg-brandBlue text-white',
    tone: 'dark',
    sticker: 'spiral',
    stickerClass: 'absolute -left-16 -top-16 w-56 opacity-20',
    chip: 'border-white/25 bg-ink/15 text-white',
  },
  yellow: {
    section: 'bg-brandYellow text-ink',
    tone: 'light',
    sticker: 'sun',
    stickerClass: 'absolute -right-14 -top-14 w-48 opacity-20',
    chip: 'border-ink/20 bg-ink/5 text-ink',
  },
  green: {
    section: 'bg-brandGreen text-white',
    tone: 'dark',
    sticker: 'flower',
    stickerClass: 'absolute -bottom-24 -right-16 w-64 opacity-20',
    chip: 'border-white/25 bg-ink/15 text-white',
  },
  cream: {
    section: 'border border-ink/10 bg-white text-ink',
    tone: 'light',
    sticker: 'eye',
    stickerClass: 'absolute -right-10 -top-10 w-40 opacity-[0.08]',
    chip: 'border-ink/15 bg-cream text-ink/70',
  },
}

export default function VideoPortfolio() {
  const [selected, setSelected] = useState<VideoItem | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [showreelOpen, setShowreelOpen] = useState(false)

  const openVideo = (video: VideoItem) => {
    setSelected(video)
    setModalOpen(true)
  }

  const isPortraitVideo = Boolean(
    selected?.videoUrl && /\.(mp4|webm|ogg|mov)$/i.test(selected.videoUrl),
  )

  return (
    <PageTransition>
      <section className="relative overflow-hidden rounded-[2.5rem] bg-grad-night p-7 text-white shadow-soft-bento sm:p-10 lg:p-12">
        <GraphicSticker
          name="flower"
          className="absolute -right-24 -top-24 w-72 opacity-20"
          rotate={-10}
        />
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow border-white/20 bg-white/10 text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-brandRed" />
              Audiovisual mobile
            </span>
            <h1 className="display-tight mt-4 text-4xl text-balance sm:text-5xl lg:text-6xl">
              Portfólio <span className="text-brandYellow">videomaker mobile</span>.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Reels, coberturas e conteúdo organizados por setor. Produto, cultura,
              oficina e bastidores — cada projeto com a sua própria energia.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/70 backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brandRed ring-4 ring-brandRed/20" />
            REC • 4K • COLOR GRADING
          </span>
        </div>
      </section>

      <button
        type="button"
        onClick={() => setShowreelOpen(true)}
        className="group relative w-full overflow-hidden rounded-[2.5rem] bg-grad-deep text-left shadow-soft-bento"
      >
        <video
          src={asset(showreel.previewVideoUrl ?? showreel.videoUrl)}
          poster={asset(showreel.thumbUrl)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />

        <span className="relative z-10 flex min-h-[340px] flex-col justify-between p-7 sm:min-h-[420px] sm:p-10">
          <span className="flex items-start justify-between gap-4">
            <span className="eyebrow border-white/20 bg-white/10 text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-brandYellow" />
              Destaque
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur">
              {showreel.duration} • 4K RAW
            </span>
          </span>

          <span className="flex items-end justify-between gap-6">
            <span>
              <span className="block font-display text-3xl font-extrabold leading-none text-white sm:text-5xl">
                {showreel.title}
              </span>
              <span className="mt-3 block text-[10px] font-bold uppercase tracking-[0.18em] text-white/75">
                {showreel.category}
              </span>
            </span>
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.6rem] bg-brandRed shadow-icon-red transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
              <Play className="ml-1 h-9 w-9 text-white" fill="currentColor" strokeWidth={0} />
            </span>
          </span>
        </span>
      </button>

      {videoSectors.map((sector, index) => {
        const style = sectorStyles[sector.background]
        const twoReels = sector.reels.length === 2

        return (
          <section
            key={sector.id}
            aria-labelledby={`sector-${sector.id}`}
            className={`relative overflow-hidden rounded-[2.5rem] p-6 shadow-soft-bento sm:p-10 ${style.section}`}
          >
            <GraphicSticker
              name={style.sticker}
              className={style.stickerClass}
              rotate={-8}
            />

            <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow={`Setor ${String(index + 1).padStart(2, '0')}`}
                title={sector.title}
                italic={sector.subtitle}
                description={sector.description}
                tone={style.tone}
                className="max-w-2xl"
              />
              <span
                className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur ${style.chip}`}
              >
                {sector.reels.length} reels
              </span>
            </div>

            <div
              className={`relative z-10 mt-9 grid gap-x-4 gap-y-10 sm:gap-x-6 ${
                twoReels
                  ? 'mx-auto max-w-md grid-cols-2 sm:max-w-lg'
                  : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {sector.reels.map((reel, reelIndex) => (
                <PhoneMockup
                  key={reel.id}
                  reel={reel}
                  index={reelIndex}
                  tone={style.tone}
                  onOpen={() => openVideo(reel)}
                  className={reelIndex % 2 === 1 ? 'sm:translate-y-7' : ''}
                />
              ))}
            </div>
          </section>
        )
      })}

      {selected && (
        <MediaModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          tag="Reel"
          meta={`Duração: ${selected.duration}`}
          title={selected.title}
          description={selected.description}
          visualClassName={
            isPortraitVideo
              ? 'h-[60vh] max-h-[640px]'
              : selected.videoUrl
                ? 'aspect-video'
                : 'aspect-[4/5] p-6 sm:aspect-[16/10] sm:p-8'
          }
          visual={
            selected.videoUrl ? (
              <VideoPlayer video={selected} />
            ) : (
              <div className="flex h-full w-full items-center justify-center gap-7">
                <img
                  src={asset(selected.thumbUrl)}
                  alt={`Preview do reel ${selected.title}`}
                  className="mockup-shadow h-full w-auto object-contain"
                />
                <div className="hidden max-w-[210px] flex-col gap-3 sm:flex">
                  <span className="eyebrow border-white/20 bg-white/10 text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-brandRed" />
                    Preview
                  </span>
                  <p className="font-display text-xl font-extrabold leading-tight text-white">
                    {selected.title}
                  </p>
                  <p className="text-xs leading-relaxed text-white/75">
                    {selected.description}
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
                    {selected.duration} • 9:16 • 4K
                  </span>
                </div>
              </div>
            )
          }
        />
      )}

      <ShowreelLightbox
        open={showreelOpen}
        video={showreel}
        onClose={() => setShowreelOpen(false)}
      />

      <ContactBanner />
    </PageTransition>
  )
}
