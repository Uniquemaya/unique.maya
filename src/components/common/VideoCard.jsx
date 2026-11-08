import { useLazyAutoplayVideo } from '../../hooks/useLazyAutoplayVideo'
import { useLanguage } from '../../lib/i18n/LanguageContext'

// Shared autoplay-preview video tile used across the AI video sections,
// video collections, the Miss 38 gallery item and the backstage reel.
// Silent in-view loop; a click hands off to the caller's sound-on lightbox.
export default function VideoCard({
  src,
  poster,
  label,
  aspect = 'aspect-[9/16]',
  className = '',
  onOpen,
  ariaLabel,
}) {
  const { videoRef, shouldLoad, isPlaying } = useLazyAutoplayVideo({ threshold: 0.5 })
  const { t } = useLanguage()

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={ariaLabel || label || t.common.openVideoAria}
      data-cursor-magnet
      className={`group relative ${aspect} overflow-hidden rounded-[3px] bg-graphite text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver ${className}`}
    >
      {poster && (
        <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      )}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={shouldLoad ? src : undefined}
        poster={poster || undefined}
        muted
        loop
        playsInline
        preload={shouldLoad ? 'metadata' : 'none'}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent opacity-90" />
      {label && (
        <span className="pointer-events-none absolute bottom-3 left-3 right-3 text-left font-sans text-[12px] tracking-[0.04em] text-platinum md:text-[13px]">
          {label}
        </span>
      )}
      {!isPlaying && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-silver/50 bg-obsidian/40 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-milk">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      )}
    </button>
  )
}
