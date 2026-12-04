import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const titles: Record<string, string> = {
  '/': 'Débora Marques — Videomaker & Designer',
  '/curriculo': 'Currículo — Débora Marques',
  '/design': 'Design — Débora Marques',
  '/videomaker': 'Videomaker — Débora Marques',
}

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.title = titles[pathname] ?? 'Débora Marques — Portfólio'
  }, [pathname])

  return null
}
