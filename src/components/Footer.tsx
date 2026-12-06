import { profile } from '../data/portfolio'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-8 sm:px-6">
      <div className="flex flex-col gap-3 border-t border-ink/10 pt-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {currentYear} {profile.name} — Vídeo, Design e conteúdo
        </span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brandGreen" />
          {profile.city}
        </span>
      </div>
    </footer>
  )
}
