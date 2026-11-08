import { useState } from 'react'
import SectionReveal from '../common/SectionReveal'
import VideoCard from '../common/VideoCard'
import MediaLightbox from '../common/MediaLightbox'
import { realWorks, backstageVideo } from '../../lib/assets'
import { useLanguage } from '../../lib/i18n/LanguageContext'

export default function BeforeAI() {
  const [lightboxItem, setLightboxItem] = useState(null)
  const { t } = useLanguage()

  return (
    <section id="before-ai" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">{t.beforeAI.eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {t.beforeAI.title}
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-silver">{t.beforeAI.subtitle}</p>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-2 gap-3 px-5 sm:px-8 md:mt-16 md:grid-cols-4 md:gap-4 md:px-16 lg:px-24"
      >
        {realWorks.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setLightboxItem({ type: 'photo', src, alt: '' })}
            aria-label={t.beforeAI.photoAria(i + 1)}
            data-cursor-magnet
            className="aspect-square overflow-hidden rounded-[3px] bg-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
        <VideoCard
          src={backstageVideo.src}
          poster={backstageVideo.poster}
          label={t.beforeAI.backstageLabel}
          aspect="aspect-square"
          ariaLabel={t.beforeAI.backstageAria}
          onOpen={() =>
            setLightboxItem({
              type: 'video',
              src: backstageVideo.src,
              poster: backstageVideo.poster,
              title: t.beforeAI.backstageLabel,
            })
          }
        />
      </SectionReveal>

      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  )
}
