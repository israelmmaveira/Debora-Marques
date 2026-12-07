/** Prefixa caminhos locais com a base do Vite (ex.: /Debora-Marques/ no GitHub Pages). */
export function asset(path: string | null | undefined): string {
  if (!path) return ''
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path
  }
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
