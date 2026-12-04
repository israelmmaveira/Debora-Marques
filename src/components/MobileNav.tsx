import { NavLink } from 'react-router-dom'
import { FileText, Sparkles, User, Video } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { navigation } from '../data/portfolio'
import type { NavIcon } from '../data/portfolio'

const icons: Record<NavIcon, LucideIcon> = {
  user: User,
  resume: FileText,
  design: Sparkles,
  video: Video,
}

export function MobileNav() {
  return (
    <nav
      aria-label="Navegação mobile"
      className="fixed bottom-4 left-4 right-4 z-40 flex items-center justify-around rounded-[1.7rem] border border-white/10 bg-ink/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
    >
      {navigation.map((item) => {
        const Icon = icons[item.icon]
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[11px] font-bold transition-all ${
                isActive
                  ? 'bg-brandYellow text-ink shadow-lg'
                  : 'text-cream/60 hover:text-cream'
              }`
            }
          >
            <Icon className="h-5 w-5" strokeWidth={2.2} />
            <span>{item.shortLabel}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
