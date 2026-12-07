export type VideoSource =
  | { type: 'embed'; src: string }
  | { type: 'file'; src: string }

const filePattern = /\.(mp4|webm|ogg|mov)$/i

/** Converte links do YouTube/Vimeo (ou arquivos diretos) em uma fonte reproduzível. */
export function resolveVideoSource(url: string | null | undefined): VideoSource | null {
  if (!url?.trim()) return null

  const trimmed = url.trim()

  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
    return filePattern.test(trimmed.split(/[?#]/)[0])
      ? { type: 'file', src: trimmed }
      : null
  }

  try {
    const parsed = new URL(trimmed)
    const host = parsed.hostname.replace(/^www\./, '')

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1)
      return id ? { type: 'embed', src: youtubeEmbed(id) } : null
    }

    if (host.endsWith('youtube.com')) {
      if (parsed.pathname === '/watch') {
        const id = parsed.searchParams.get('v')
        return id ? { type: 'embed', src: youtubeEmbed(id) } : null
      }

      const shorts = parsed.pathname.match(/^\/(?:shorts|embed)\/([\w-]+)/)
      return shorts ? { type: 'embed', src: youtubeEmbed(shorts[1]) } : null
    }

    if (host.endsWith('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean)[0]
      return id ? { type: 'embed', src: `https://player.vimeo.com/video/${id}?autoplay=1` } : null
    }

    if (filePattern.test(parsed.pathname)) {
      return { type: 'file', src: trimmed }
    }
  } catch {
    return null
  }

  return null
}

function youtubeEmbed(id: string): string {
  return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`
}
