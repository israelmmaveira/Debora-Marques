import {
  Award,
  BadgeCheck,
  Briefcase,
  Download,
  GraduationCap,
  Wrench,
} from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { MaximalistIcon } from '../components/MaximalistIcon'
import { GraphicSticker } from '../components/GraphicSticker'
import { ContactBanner } from '../components/ContactBanner'
import { useUI } from '../context/UIContext'
import {
  certifications,
  education,
  experience,
  profile,
  tools,
} from '../data/portfolio'
import type { Accent } from '../data/portfolio'

const markerStyles: Record<Accent, string> = {
  blue: 'bg-brandBlue ring-blue-100',
  green: 'bg-brandGreen ring-green-100',
  red: 'bg-brandRed ring-red-100',
  yellow: 'bg-brandYellow ring-yellow-100',
}

const periodStyles: Record<Accent, string> = {
  blue: 'bg-blue-50 text-brandBlue',
  green: 'bg-green-50 text-brandGreen',
  red: 'bg-red-50 text-red-800',
  yellow: 'bg-yellow-50 text-yellow-700',
}

export default function Resume() {
  const { showToast } = useUI()

  const handleCvClick = () => {
    if (profile.cvUrl) {
      window.open(profile.cvUrl, '_blank', 'noopener,noreferrer')
      return
    }
    showToast('Currículo em PDF em breve — fale comigo no WhatsApp.')
  }

  return (
    <PageTransition>
      <section className="relative overflow-hidden rounded-[2.5rem] bg-grad-night p-7 text-white shadow-soft-bento sm:p-10 lg:p-12">
        <GraphicSticker
          name="spiral"
          className="absolute -right-20 -top-20 w-72 opacity-20"
          rotate={12}
        />
        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow border-white/20 bg-white/10 text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-brandYellow" />
              Trajetória profissional
            </span>
            <h1 className="display-tight mt-4 text-4xl text-balance sm:text-5xl lg:text-6xl">
              Currículo &amp;{' '}
              <span className="text-brandYellow">competências</span>.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Seis anos entre escrita, edição e mão na massa. Uma trajetória
              construída na prática, com diferentes clientes.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCvClick}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-brandYellow px-6 py-3.5 text-sm font-extrabold text-ink shadow-icon-yellow transition-all hover:bg-yellow-300 active:scale-95"
          >
            <Download className="h-5 w-5" strokeWidth={2.4} />
            Baixar CV (PDF)
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          className="bento-card space-y-7 p-6 sm:p-8 lg:col-span-7"
          aria-labelledby="resume-experience"
        >
          <div className="flex items-center gap-4">
            <MaximalistIcon variant="blue" size="md">
              <Briefcase strokeWidth={2.2} />
            </MaximalistIcon>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Linha do tempo
              </p>
              <h2
                id="resume-experience"
                className="font-display text-2xl font-extrabold text-ink"
              >
                Experiência
              </h2>
            </div>
          </div>

          <div className="ml-3 space-y-7 border-l-2 border-ink/10 pl-6">
            {experience.map((job) => (
              <article key={`${job.company}-${job.period}`} className="relative">
                <span
                  className={`absolute -left-[33px] top-1.5 h-3.5 w-3.5 rounded-full ring-4 ${markerStyles[job.accent]}`}
                />
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ${periodStyles[job.accent]}`}
                >
                  {job.period}
                </span>
                <h3 className="mt-2 font-display text-lg font-extrabold text-ink">
                  {job.role}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wide text-ink/60">
                  {job.company} • {job.location}
                </p>
                {job.description && (
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {job.description}
                  </p>
                )}
                {job.bullets && (
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/60">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-6 lg:col-span-5 lg:h-full">
          <section
            className="bento-card shrink-0 space-y-5 p-6 sm:p-8"
            aria-labelledby="resume-education"
          >
            <div className="flex items-center gap-4">
              <MaximalistIcon variant="green" size="md">
                <GraduationCap strokeWidth={2.2} />
              </MaximalistIcon>
              <h2
                id="resume-education"
                className="font-display text-2xl font-extrabold text-ink"
              >
                Formação
              </h2>
            </div>
            <div className="space-y-3">
              {education.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-ink/10 bg-cream p-4 transition-colors hover:border-brandGreen/40"
                >
                  <span className="text-[11px] font-bold text-brandGreen">
                    {item.period}
                  </span>
                  <h3 className="mt-0.5 font-display font-extrabold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink/60">{item.school}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            className="relative flex flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-brandYellow p-6 shadow-soft-bento sm:p-8 lg:flex-1"
            aria-labelledby="resume-tools"
          >
            <GraphicSticker
              name="sun"
              className="absolute -right-10 -top-10 w-40 text-ink opacity-20"
              rotate={10}
            />
            <div className="relative flex flex-1 flex-col justify-between gap-5">
              <div className="flex items-center gap-4">
                <MaximalistIcon variant="red" size="md">
                  <Wrench strokeWidth={2.2} />
                </MaximalistIcon>
                <h2
                  id="resume-tools"
                  className="font-display text-2xl font-extrabold text-ink"
                >
                  Ferramentas
                </h2>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tools.map((tool) => (
                  <li
                    key={tool}
                    className="flex items-center justify-center rounded-full border border-ink/15 bg-ink px-4 py-3 text-center text-base font-extrabold text-cream sm:text-lg lg:text-xl"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>

      <section
        className="bento-card p-6 sm:p-8"
        aria-labelledby="resume-certifications"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <MaximalistIcon variant="red" size="md">
              <Award strokeWidth={2.2} />
            </MaximalistIcon>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
                Aprendizado contínuo
              </p>
              <h2
                id="resume-certifications"
                className="font-display text-2xl font-extrabold text-ink"
              >
                Certificações
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
            {certifications.length} certificações
          </span>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {certifications.map((certification) => (
            <li
              key={certification.title}
              className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-cream p-4"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brandRed ring-1 ring-ink/10">
                <BadgeCheck className="h-4 w-4" strokeWidth={2.4} />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-extrabold leading-snug text-ink">
                  {certification.title}
                </span>
                <span className="mt-0.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-ink/60">
                  {certification.issuer}
                  {certification.inProgress && (
                    <span className="rounded-full bg-brandYellow px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-ink">
                      Em curso
                    </span>
                  )}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ContactBanner />
    </PageTransition>
  )
}
