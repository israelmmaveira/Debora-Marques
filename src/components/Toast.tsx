import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useUI } from '../context/UIContext'

export function Toast() {
  const { toast } = useUI()

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 top-6 z-[60] flex justify-end sm:right-6"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border border-white/10 bg-ink px-5 py-3.5 text-cream shadow-2xl sm:max-w-sm"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brandYellow text-ink">
              <CheckCircle2 className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="text-sm font-medium leading-snug">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
