import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionReveal from '../common/SectionReveal'
import VideoCard from '../common/VideoCard'
import MediaLightbox from '../common/MediaLightbox'
import { useLanguage } from '../../lib/i18n/LanguageContext'
import { getVideoCollections } from '../../lib/i18n/content'
import { luxEase } from '../../lib/motion'

function CollectionOverlay({ collection, onClose }) {
  const panelRef = useRef(null)
  const [lightboxItem, setLightboxItem] = useState(null)
  const { t } = useLanguage()

  useEffect(() => {
    if (!collection) return
    const previouslyFocused = document.activeElement
    panelRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !lightboxItem) onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [collection, onClose, lightboxItem])

  useEffect(() => {
    if (!collection) setLightboxItem(null)
  }, [collection])

  return (
    <AnimatePresence>
      {collection && (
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
            aria-labelledby="collection-overlay-title"
            tabIndex={-1}
            className="relative w-full max-w-4xl bg-graphite text-milk shadow-2xl focus:outline-none sm:rounded-[3px]"
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
            transition={{ duration: 0.65, ease: luxEase }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.videoCollections.closeAria}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-silver/30 bg-obsidian/60 text-platinum backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <div className="px-6 pb-10 pt-8 sm:px-10 sm:pt-10">
              <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-silver-dim">
                {collection.category}
              </p>
              <h2
                id="collection-overlay-title"
                className="mt-3 font-serif text-3xl font-light text-platinum sm:text-4xl"
              >
                {collection.title}
              </h2>
              <p className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-silver">
                {collection.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-silver/15 pt-6 sm:grid-cols-3 md:grid-cols-4">
                {collection.clips.map((clip, i) => (
                  <VideoCard
                    key={clip.src}
                    src={clip.src}
                    poster={clip.poster}
                    label={t.videoCollections.videoLabel}
                    aspect="aspect-[3/4]"
                    ariaLabel={t.videoCollections.clipAria(collection.title, i + 1)}
                    onOpen={() =>
                      setLightboxItem({ type: 'video', src: clip.src, poster: clip.poster, title: t.videoCollections.videoLabel })
                    }
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function VideoCollections() {
  const [activeSlug, setActiveSlug] = useState(null)
  const { lang, t } = useLanguage()
  const videoCollections = useMemo(() => getVideoCollections(lang), [lang])
  const activeCollection = videoCollections.find((c) => c.slug === activeSlug) || null

  return (
    <section id="video-collections" className="relative bg-obsidian py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver">Collections</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {t.videoCollections.title}
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-silver">{t.videoCollections.subtitle}</p>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-1 gap-4 px-5 sm:grid-cols-3 sm:px-8 md:mt-16 md:gap-5 md:px-16 lg:px-24"
      >
        {videoCollections.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setActiveSlug(c.slug)}
            aria-label={t.videoCollections.openAria(c.title)}
            data-cursor-magnet
            className="group relative aspect-[3/4] overflow-hidden rounded-[3px] bg-graphite text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            <img
              src={c.clips[0].poster}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,0.8,0.24,1)] group-hover:scale-[1.05]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/10 to-transparent" />
            <span className="pointer-events-none absolute right-3 top-3 rounded-[2px] border border-silver/40 bg-obsidian/50 px-2.5 py-1 font-sans text-[11px] tracking-[0.1em] text-platinum backdrop-blur-sm">
              {t.videoCollections.countLabel(c.clips.length)}
            </span>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-silver-dim">{c.category}</p>
              <h3 className="mt-2 font-serif text-xl font-light text-platinum">{c.title}</h3>
            </div>
          </button>
        ))}
      </SectionReveal>

      <CollectionOverlay collection={activeCollection} onClose={() => setActiveSlug(null)} />
    </section>
  )
}
