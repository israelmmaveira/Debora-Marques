import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Clapperboard,
  MonitorSmartphone,
  Palette,
  Zap,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { MaximalistIcon } from '../components/MaximalistIcon'
import { ContactBanner } from '../components/ContactBanner'
import { SectionHeading } from '../components/SectionHeading'
import { GraphicSticker } from '../components/GraphicSticker'
import { profile, specialties } from '../data/portfolio'
import type { SpecialistIcon } from '../data/portfolio'
import { asset } from '../lib/assets'

const specialtyIcons: Record<SpecialistIcon, LucideIcon> = {
  palette: Palette,
  video: Clapperboard,
  motion: Zap,
  ui: MonitorSmartphone,
}

const marqueeWords = [
  'Vídeo',
  'Conteúdo',
  'Criação',
  'Identidade',
  'Design',
  'Reels',
  'Vídeo',
  'Conteúdo',
  'Direção',
  'Identidade',
  'Motion',
  'Reels',
]

export default function Home() {
  return (
    <PageTransition>
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-ink/10 bg-white p-7 shadow-soft-bento sm:p-10 lg:col-span-8 lg:p-12">
          <GraphicSticker
            name="sun"
            className="absolute -right-16 -top-16 w-56 opacity-[0.12]"
            rotate={8}
          />
          <div className="relative z-10">
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brandGreen" />
              {profile.availability}
            </span>

            <h1 className="display-tight mt-6 text-[2.65rem] text-balance sm:text-6xl lg:text-[4.4rem]">
              Inovação também é solucionar o que já{' '}
              <span className="highlight">existe</span>.
            </h1>

            <p className="mt-4 max-w-xl font-display text-lg leading-snug text-brandBlue sm:text-2xl">
              Conteúdo, design e vídeo mobile para comunicar de diferentes formas.
            </p>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">
              Sou <strong className="font-bold text-ink">{profile.name}</strong>,{' '}
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/design"
                className="flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-6 py-3 text-sm font-bold text-ink transition-all hover:border-brandBlue hover:text-brandBlue active:scale-95"
              >
                Design
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/videomaker"
                className="flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-6 py-3 text-sm font-bold text-ink transition-all hover:border-brandBlue hover:text-brandBlue active:scale-95"
              >
                Videomaker
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <Link
                to="/curriculo"
                className="flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-6 py-3 text-sm font-bold text-ink transition-all hover:border-brandBlue hover:text-brandBlue active:scale-95"
              >
                Currículo
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
              <span>{profile.city}</span>
              <span className="h-1 w-1 rounded-full bg-brandRed" />
              <span>design e criação de conteúdo</span>
              <span className="h-1 w-1 rounded-full bg-brandGreen" />
              <span>captação e edição de vídeo</span>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] bg-grad-deep p-6 text-white shadow-soft-bento sm:p-8 lg:col-span-4">
          <img
            src={asset('/brand/eye-cream.png')}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-48 select-none opacity-20"
          />
          <div className="relative flex items-center justify-between gap-3">
            <span className="eyebrow border-white/20 bg-white/10 text-white">
              Desde 2020
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/70">
              BH • MG
            </span>
          </div>

          <div className="relative my-8 flex items-center justify-center">
            <span className="absolute h-48 w-48 rounded-full bg-brandYellow/25 blur-2xl" />
            <div className="relative flex aspect-square w-full max-w-[230px] items-center justify-center rounded-full border border-white/20 bg-white/10 p-8 backdrop-blur">
              <img
                src={asset('/brand/eye-cream.png')}
                alt={`Marca de ${profile.name}`}
                className="w-full drop-shadow-2xl"
              />
            </div>
            <span className="absolute -right-1 top-1 rounded-2xl bg-brandYellow px-3 py-2 text-[10px] font-extrabold uppercase leading-none text-ink shadow-icon-yellow">
              +{profile.experienceYears} anos
            </span>
          </div>

          <div className="relative grid grid-cols-3 gap-2">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center backdrop-blur"
              >
                <span className="block font-display text-xl font-extrabold leading-none text-brandYellow">
                  {metric.value}
                </span>
                <span className="mt-1.5 block text-[9px] font-bold uppercase leading-tight tracking-wide text-white">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="marquee-mask relative -mx-4 overflow-hidden border-y border-ink/10 bg-brandYellow py-3.5 sm:-mx-6"
      >
        <div className="flex w-max animate-marquee items-center gap-8 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8">
              {marqueeWords.map((word, index) => (
                <span key={`${copy}-${index}`} className="flex items-center gap-8">
                  <span className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-ink/70">
                    {word}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-ink/25" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section aria-labelledby="specialties-title">
        <SectionHeading
          eyebrow="O que eu faço"
          title={
            <>
              Do conceito ao <span className="highlight">feed</span>.
            </>
          }
          italic="Quatro frentes, uma mesma direção criativa."
          description="Cada projeto começa com uma pergunta: o que essa marca precisa fazer sentir? O formato vem depois — e pode ser vídeo, marca ou os dois."
        />

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((specialty, index) => {
            const Icon = specialtyIcons[specialty.icon]
            return (
              <article
                key={specialty.title}
                className="group relative overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-6 shadow-soft-bento transition-all duration-300 hover:-translate-y-1 hover:border-brandBlue/30 hover:shadow-card"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-3 font-display text-5xl font-extrabold leading-none text-ink/45"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <MaximalistIcon variant={specialty.accent} size="lg" className="mb-5">
                  <Icon strokeWidth={2.2} />
                </MaximalistIcon>
                <h3 className="font-display text-lg font-extrabold text-ink">
                  {specialty.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {specialty.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      <section
        aria-label="Manifesto criativo"
        className="relative overflow-hidden rounded-[2.5rem] bg-grad-editorial p-8 text-white shadow-soft-bento sm:p-12"
      >
        <span aria-hidden="true" className="paper-grid absolute inset-0 opacity-10" />
        <GraphicSticker
          name="lips"
          className="absolute bottom-6 right-4 w-36 rotate-6 opacity-60 sm:bottom-auto sm:top-1/2 sm:right-10 sm:w-52 sm:-translate-y-1/2 sm:opacity-95"
        />
        <div className="relative z-10 max-w-2xl">
          <span className="eyebrow border-white/25 bg-white/10 text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-brandYellow" />
            Manifesto
          </span>
          <p className="display-tight mt-5 text-3xl text-balance sm:text-4xl lg:text-5xl">
            “O design é tanto uma questão de identificar problemas quanto de{' '}
            <span className="highlight">resolvê-los.”</span>
          </p>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60 sm:text-xs">
            Bryan Lawson
          </p>
        </div>
      </section>

      <ContactBanner />
    </PageTransition>
  )
}
