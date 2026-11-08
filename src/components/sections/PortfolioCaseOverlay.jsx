import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { luxEase } from '../../lib/motion'
import { useLanguage } from '../../lib/i18n/LanguageContext'
import MediaLightbox from '../common/MediaLightbox'
import VideoCard from '../common/VideoCard'

export default function PortfolioCaseOverlay({ work, onClose }) {
  const panelRef = useRef(null)
  const [lightboxItem, setLightboxItem] = useState(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (!work) return
    const previouslyFocused = document.activeElement
    panelRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxItem) return // MediaLightbox handles its own Escape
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
  }, [work, onClose, lightboxItem])

  useEffect(() => {
    if (!work) setLightboxItem(null)
  }, [work])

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
              aria-label={t.portfolio.closeAria}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-silver/30 bg-obsidian/60 text-platinum backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setLightboxItem({ type: 'photo', src: work.cover, alt: work.title })}
              aria-label={t.portfolio.coverAria(work.title)}
              data-cursor-magnet
              className="block aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]"
            >
              <img src={work.cover} alt="" className="h-full w-full object-cover" />
            </button>

            <div className="px-6 py-8 sm:px-10 sm:py-10">
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-silver-dim">
                {work.caption}
              </p>
              <h2
                id="case-overlay-title"
                className="mt-3 font-serif text-3xl font-light text-platinum sm:text-4xl"
              >
                {work.title}
              </h2>
              <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-silver">
                {work.description}
              </p>

              {work.gallery.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-silver/15 pt-6 sm:grid-cols-3">
                  {work.gallery.map((item, i) =>
                    item.type === 'video' ? (
                      <VideoCard
                        key={item.src}
                        src={item.src}
                        poster={item.poster}
                        aspect="aspect-[3/4]"
                        ariaLabel={t.portfolio.videoAria(work.title)}
                        onOpen={() =>
                          setLightboxItem({ type: 'video', src: item.src, poster: item.poster, title: work.title })
                        }
                      />
                    ) : (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setLightboxItem({ type: 'photo', src: item.src, alt: work.title })}
                        aria-label={t.portfolio.photoAria(work.title, i + 1)}
                        data-cursor-magnet
                        className="flex items-center justify-center overflow-hidden rounded-[2px] bg-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver"
                      >
                        <img src={item.src} alt="" loading="lazy" className="h-auto w-full object-contain" />
                      </button>
                    ),
                  )}
                </div>
              )}
            </div>
          </motion.div>

          <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
