import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { designProjects } from '../data/portfolio'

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

    const project = pathname.startsWith('/design/')
      ? designProjects.find((item) => `/design/${item.slug}` === pathname)
      : undefined

    document.title = project
      ? `${project.caseStudy.title} — Débora Marques`
      : titles[pathname] ?? 'Débora Marques — Portfólio'
  }, [pathname])

  return null
}
