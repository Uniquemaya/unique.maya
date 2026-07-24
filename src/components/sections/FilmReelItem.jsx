import { useInViewVideo } from '../../hooks/useInViewVideo'

export default function FilmReelItem({ src, poster, caption }) {
  const { videoRef, toggle, isPlaying } = useInViewVideo({ threshold: 0.55 })

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${caption} — ${isPlaying ? 'поставить на паузу' : 'воспроизвести'}`}
      data-cursor-magnet
      className="group relative aspect-[9/16] w-[62vw] shrink-0 snap-start overflow-hidden rounded-[3px] bg-graphite focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver sm:w-[38vw] md:w-[22vw] lg:w-[19vw]"
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={src}
        poster={poster || undefined}
        muted
        loop
        playsInline
        preload="none"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent opacity-90" />
      <span className="pointer-events-none absolute bottom-3 left-3 right-3 text-left font-sans text-[12px] tracking-[0.04em] text-platinum md:text-[13px]">
        {caption}
      </span>
      {!isPlaying && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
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
