import { ArrowUpRight, Copy, Mail } from 'lucide-react'
import { Modal } from './Modal'
import { MaximalistIcon } from './MaximalistIcon'
import { LinkedInIcon, WhatsAppIcon } from './BrandIcons'
import { useUI } from '../context/UIContext'
import { profile } from '../data/portfolio'
import { asset } from '../lib/assets'

export function ContactModal() {
  const { contactOpen, closeContact, copyEmail } = useUI()

  return (
    <Modal
      open={contactOpen}
      onClose={closeContact}
      labelledBy="contact-modal-title"
      panelClassName="max-w-md"
    >
      <div className="relative overflow-hidden bg-grad-deep p-7 pr-16 text-white">
        <img
          src={asset('/brand/eye-cream.png')}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-8 w-32 select-none opacity-25"
        />
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
          Conexão direta
        </span>
        <h2 id="contact-modal-title" className="display-tight mt-2 text-3xl">
          Vamos conversar!
        </h2>
        <p className="mt-2 text-sm text-white/70">Escolha seu canal favorito abaixo:</p>
      </div>

      <div className="space-y-3 p-6">
        <a
          href={profile.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-cream p-4 text-ink transition-all hover:border-brandGreen hover:bg-brandGreen hover:text-white"
        >
          <span className="flex min-w-0 items-center gap-3.5">
            <MaximalistIcon variant="green" size="sm">
              <WhatsAppIcon className="h-5 w-5" />
            </MaximalistIcon>
            <span className="min-w-0">
              <span className="block text-sm font-bold">WhatsApp</span>
              <span className="block truncate text-xs opacity-70">
                {profile.whatsappLabel}
              </span>
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
        </a>

        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-cream p-4 text-ink transition-all hover:border-brandBlue hover:bg-brandBlue hover:text-white"
        >
          <span className="flex min-w-0 items-center gap-3.5">
            <MaximalistIcon variant="blue" size="sm">
              <LinkedInIcon className="h-5 w-5" />
            </MaximalistIcon>
            <span className="min-w-0">
              <span className="block text-sm font-bold">LinkedIn</span>
              <span className="block truncate text-xs opacity-70">
                {profile.linkedinHandle}
              </span>
            </span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
        </a>

        <button
          type="button"
          onClick={() => void copyEmail(profile.email)}
          className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-cream p-4 text-left text-ink transition-all hover:border-brandRed hover:bg-brandRed hover:text-white"
        >
          <span className="flex min-w-0 items-center gap-3.5">
            <MaximalistIcon variant="red" size="sm">
              <Mail className="h-5 w-5" strokeWidth={2.2} />
            </MaximalistIcon>
            <span className="min-w-0">
              <span className="block text-sm font-bold">E-mail</span>
              <span className="block truncate text-xs opacity-70">{profile.email}</span>
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold text-ink">
            <Copy className="h-3 w-3" strokeWidth={2.6} />
            Copiar
          </span>
        </button>
      </div>
    </Modal>
  )
}
