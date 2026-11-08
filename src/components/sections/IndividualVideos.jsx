import { useMemo, useState } from 'react'
import SectionReveal from '../common/SectionReveal'
import VideoCard from '../common/VideoCard'
import MediaLightbox from '../common/MediaLightbox'
import { useLanguage } from '../../lib/i18n/LanguageContext'
import { getIndividualVideos } from '../../lib/i18n/content'

export default function IndividualVideos() {
  const [active, setActive] = useState(null)
  const { lang, t } = useLanguage()
  const individualVideos = useMemo(() => getIndividualVideos(lang), [lang])

  return (
    <section id="ai-videos" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">AI Films</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {t.individualVideos.title}
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-silver">{t.individualVideos.subtitle}</p>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-2 gap-4 px-5 sm:px-8 md:mt-16 md:grid-cols-3 md:gap-5 md:px-16 lg:px-24"
      >
        {individualVideos.map((v) => (
          <VideoCard
            key={v.slug}
            src={v.src}
            poster={v.poster}
            label={v.title}
            aspect="aspect-[3/4]"
            ariaLabel={t.individualVideos.openAria(v.title)}
            onOpen={() => setActive(v)}
          />
        ))}
      </SectionReveal>

      <MediaLightbox
        item={active ? { type: 'video', ...active } : null}
        onClose={() => setActive(null)}
      />
    </section>
  )
}
