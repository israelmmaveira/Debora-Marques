import { ArrowUpRight, Mail } from 'lucide-react'
import { MaximalistIcon } from './MaximalistIcon'
import { LinkedInIcon, WhatsAppIcon } from './BrandIcons'
import { GraphicSticker } from './GraphicSticker'
import { useUI } from '../context/UIContext'
import { profile } from '../data/portfolio'

export function ContactBanner() {
  const { copyEmail } = useUI()

  return (
    <section
      aria-labelledby="contact-banner-title"
      className="relative overflow-hidden rounded-[2.5rem] bg-grad-night p-7 text-white shadow-soft-bento sm:p-10 lg:p-12"
    >
      <GraphicSticker
        name="pattern"
        className="absolute -right-28 -top-28 w-[460px] rotate-12 opacity-20 mix-blend-screen"
      />
      <GraphicSticker
        name="flower"
        className="absolute -bottom-20 -left-20 w-56 opacity-25"
        rotate={-12}
      />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-brandGreen/30 blur-3xl" />

      <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <span className="eyebrow border-white/20 bg-white/10 text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-brandYellow" />
            Contato direto
          </span>
          <h2
            id="contact-banner-title"
            className="display-tight mt-5 text-3xl text-balance sm:text-4xl lg:text-5xl"
          >
            Vamos tirar sua próxima{' '}
            <span className="highlight">ideia</span> do papel?
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Escolha o canal mais prático. Conte o que você precisa e eu volto com
            um caminho criativo.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brandGreen" />
            Respondo em até 24h úteis
          </p>
        </div>

        <div className="grid w-full gap-3 sm:grid-cols-3 lg:col-span-6">
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/10 p-4 transition-all duration-300 hover:border-brandGreen hover:bg-brandGreen"
          >
            <span className="flex items-start justify-between">
              <MaximalistIcon variant="green" size="sm">
                <WhatsAppIcon className="h-5 w-5" />
              </MaximalistIcon>
              <ArrowUpRight className="h-4 w-4 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                WhatsApp
              </span>
              <span className="mt-1 block text-sm font-bold">Conversar</span>
            </span>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/10 p-4 transition-all duration-300 hover:border-brandBlue hover:bg-brandBlue"
          >
            <span className="flex items-start justify-between">
              <MaximalistIcon variant="blue" size="sm">
                <LinkedInIcon className="h-5 w-5" />
              </MaximalistIcon>
              <ArrowUpRight className="h-4 w-4 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </span>
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                LinkedIn
              </span>
              <span className="mt-1 block text-sm font-bold">Ver perfil</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => void copyEmail(profile.email)}
            className="group flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/10 p-4 text-left transition-all duration-300 hover:border-brandRed hover:bg-brandRed"
          >
            <span className="flex items-start justify-between">
              <MaximalistIcon variant="red" size="sm">
                <Mail className="h-5 w-5" strokeWidth={2.2} />
              </MaximalistIcon>
              <ArrowUpRight className="h-4 w-4 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                E-mail (copiar)
              </span>
              <span className="mt-1 block break-all text-[11px] font-semibold leading-snug">
                {profile.email}
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
