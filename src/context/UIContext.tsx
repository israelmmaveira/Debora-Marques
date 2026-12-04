import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

interface UIContextValue {
  contactOpen: boolean
  openContact: () => void
  closeContact: () => void
  toast: string | null
  showToast: (message: string) => void
  copyEmail: (email: string) => Promise<void>
}

const UIContext = createContext<UIContextValue | null>(null)

const TOAST_DURATION = 3200

export function UIProvider({ children }: { children: ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), TOAST_DURATION)
  }, [])

  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])

  const copyEmail = useCallback(
    async (email: string) => {
      let copied = false

      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard API indisponível')
        await navigator.clipboard.writeText(email)
        copied = true
      } catch {
        const field = document.createElement('textarea')
        field.value = email
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.opacity = '0'
        document.body.appendChild(field)
        field.select()
        try {
          copied = document.execCommand('copy')
        } catch {
          copied = false
        }
        document.body.removeChild(field)
      }

      showToast(copied ? `E-mail copiado: ${email}` : `E-mail: ${email}`)
    },
    [showToast],
  )

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  const value = useMemo(
    () => ({ contactOpen, openContact, closeContact, toast, showToast, copyEmail }),
    [contactOpen, openContact, closeContact, toast, showToast, copyEmail],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI(): UIContextValue {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI precisa estar dentro de <UIProvider>')
  return context
}
