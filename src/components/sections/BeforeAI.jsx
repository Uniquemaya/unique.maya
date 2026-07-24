import SectionReveal from '../common/SectionReveal'
import { realWorks, backstageVideo } from '../../lib/assets'
import { useInViewVideo } from '../../hooks/useInViewVideo'

function BackstageTile() {
  const { videoRef, toggle, isPlaying } = useInViewVideo({ threshold: 0.5 })
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Закулисное видео со съёмок — ${isPlaying ? 'поставить на паузу' : 'воспроизвести'}`}
      data-cursor-magnet
      className="group relative aspect-square overflow-hidden rounded-[3px] bg-graphite focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={backstageVideo.src}
        poster={backstageVideo.poster}
        muted
        loop
        playsInline
        preload="none"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
      <span className="pointer-events-none absolute bottom-3 left-3 font-sans text-[11px] uppercase tracking-[0.2em] text-platinum">
        Backstage
      </span>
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

export default function BeforeAI() {
  return (
    <section id="before-ai" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">Фундамент</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          До AI
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-silver">
          Пять лет реальных съёмок, стилизации и работы с людьми — фундамент,
          на котором строится всё остальное.
        </p>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-2 gap-3 px-5 sm:px-8 md:mt-16 md:grid-cols-4 md:gap-4 md:px-16 lg:px-24"
      >
        {realWorks.map((src) => (
          <div key={src} className="aspect-square overflow-hidden rounded-[3px] bg-obsidian">
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
        <BackstageTile />
      </SectionReveal>
    </section>
  )
}
