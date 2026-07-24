import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { luxEase } from '../../lib/motion'

export default function PortfolioCaseOverlay({ work, onClose }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!work) return
    const previouslyFocused = document.activeElement
    panelRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [work, onClose])

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-obsidian/92 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: luxEase }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-overlay-title"
            tabIndex={-1}
            className="relative w-full max-w-3xl bg-graphite text-milk shadow-2xl focus:outline-none sm:rounded-[3px]"
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
            transition={{ duration: 0.65, ease: luxEase }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть кейс"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-silver/30 bg-obsidian/60 text-platinum backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]">
              <img src={work.cover} alt="" className="h-full w-full object-cover" />
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-silver-dim">
                {work.tag}
              </p>
              <h2
                id="case-overlay-title"
                className="mt-3 font-serif text-3xl font-light text-platinum sm:text-4xl"
              >
                {work.title}
              </h2>
              <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-silver">
                {work.summary}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-silver/15 pt-6 font-sans text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-silver-dim">Роль</dt>
                  <dd className="mt-1 text-silver">{work.role}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-silver-dim">Инструменты</dt>
                  <dd className="mt-1 text-silver">{work.tools}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-silver-dim">Год</dt>
                  <dd className="mt-1 text-silver">{work.year}</dd>
                </div>
              </dl>

              <div className="mt-8 space-y-6 border-t border-silver/15 pt-6">
                <div>
                  <h3 className="font-serif text-lg font-light text-platinum">Концепция</h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-silver">{work.concept}</p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-light text-platinum">Процесс</h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-silver">{work.process}</p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-light text-platinum">Итог</h3>
                  <p className="mt-2 font-sans text-[15px] leading-relaxed text-silver">{work.result}</p>
                </div>
              </div>

              {work.gallery.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-silver/15 pt-6 sm:grid-cols-3">
                  {work.gallery.map((src) => (
                    <div key={src} className="aspect-[3/4] overflow-hidden rounded-[2px] bg-obsidian">
                      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
