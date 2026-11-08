import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { luxEase } from '../../lib/motion'
import { useLanguage } from '../../lib/i18n/LanguageContext'

// Generic full-screen viewer for a single photo or a sound-on video player.
// - image: uncropped (object-contain), never cuts off collages/landscapes.
// - video: real controls + audio, autoplays on open, pauses on close so
//   only one clip is ever audible at a time across the site.
export default function MediaLightbox({ item, onClose }) {
  const panelRef = useRef(null)
  const videoRef = useRef(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (!item) return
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
          'a[href], button:not([disabled]), video, [tabindex]:not([tabindex="-1"])',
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
    const videoEl = videoRef.current

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
      if (videoEl) {
        videoEl.pause()
        videoEl.currentTime = 0
      }
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: luxEase }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={item.title || t.common.viewerAria}
            tabIndex={-1}
            className="relative flex max-h-[90svh] w-full max-w-4xl flex-col items-center focus:outline-none"
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            transition={{ duration: 0.5, ease: luxEase }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.closeAria}
              className="absolute -top-2 right-0 z-10 flex h-10 w-10 -translate-y-full items-center justify-center rounded-full border border-silver/30 bg-obsidian/60 text-platinum backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver sm:translate-y-0 sm:top-4 sm:right-4"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            {item.type === 'video' ? (
              <video
                ref={videoRef}
                key={item.src}
                className="max-h-[75svh] w-auto max-w-full rounded-[3px] bg-obsidian"
                src={item.src}
                poster={item.poster || undefined}
                controls
                autoPlay
                playsInline
                preload="auto"
              />
            ) : (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt || ''}
                className="max-h-[80svh] w-auto max-w-full rounded-[3px] object-contain"
              />
            )}

            {(item.title || item.category || item.description) && (
              <div className="mt-4 w-full max-w-2xl px-1 text-left sm:text-center">
                {item.category && (
                  <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-silver-dim">
                    {item.category}
                  </p>
                )}
                {item.title && (
                  <h3 className="mt-2 font-serif text-xl font-light text-platinum sm:text-2xl">{item.title}</h3>
                )}
                {item.description && (
                  <p className="mx-auto mt-2 max-w-xl font-sans text-[14px] leading-relaxed text-silver">
                    {item.description}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
