import { Link, NavLink } from 'react-router-dom'
import { navigation, profile } from '../data/portfolio'
import { useUI } from '../context/UIContext'
import { LogoMark } from './LogoMark'

export function Navbar() {
  const { openContact } = useUI()

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-2xl text-left focus-visible:ring-offset-0"
        >
          <LogoMark />
          <span className="hidden sm:block">
            <span className="block whitespace-nowrap font-display text-lg font-extrabold leading-none tracking-tight">
              {profile.name}
            </span>
            <span className="mt-1 hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60 lg:block">
              {profile.subtitle}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden shrink-0 items-center rounded-full border border-ink/10 bg-white/80 p-1.5 shadow-card backdrop-blur md:flex"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 xl:px-5 ${
                  isActive
                    ? 'bg-brandBlue text-white shadow-icon-blue'
                    : 'text-ink/60 hover:bg-cream hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={openContact}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-cream shadow-card transition-all duration-300 hover:bg-brandBlue hover:shadow-icon-blue active:scale-95 sm:px-5"
        >
          <span className="h-2 w-2 rounded-full bg-brandGreen ring-4 ring-brandGreen/25" />
          Fale Comigo
        </button>
      </div>
    </header>
  )
}
