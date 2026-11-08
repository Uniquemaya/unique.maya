import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionReveal from '../common/SectionReveal'
import PortfolioCaseOverlay from './PortfolioCaseOverlay'
import { useLanguage } from '../../lib/i18n/LanguageContext'
import { getPhotoProjects } from '../../lib/i18n/content'
import { luxEase } from '../../lib/motion'

export default function Portfolio() {
  const [activeSlug, setActiveSlug] = useState(null)
  const { lang, t } = useLanguage()
  const photoProjects = useMemo(() => getPhotoProjects(lang), [lang])
  const activeWork = photoProjects.find((w) => w.slug === activeSlug) || null

  return (
    <section id="works" className="relative bg-obsidian py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">Portfolio</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {t.portfolio.title}
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-silver">{t.portfolio.subtitle}</p>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-1 gap-4 px-5 sm:grid-cols-2 sm:px-8 md:mt-16 md:grid-cols-3 md:gap-5 md:px-16 lg:px-24"
      >
        {photoProjects.map((work, i) => (
          <motion.button
            key={work.slug}
            type="button"
            onClick={() => setActiveSlug(work.slug)}
            aria-label={t.portfolio.openAria(work.title)}
            data-cursor-magnet
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: luxEase, delay: (i % 3) * 0.08 }}
            className="group relative aspect-[3/4] overflow-hidden rounded-[3px] bg-graphite text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            <img
              src={work.cover}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,0.8,0.24,1)] group-hover:scale-[1.05]"
            />
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent ${
                work.lightCover ? 'from-obsidian via-obsidian/55' : 'from-obsidian/95 via-obsidian/10'
              }`}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-silver-dim">
                {work.caption}
              </p>
              <h3 className="mt-2 font-serif text-xl font-light text-platinum">{work.title}</h3>
            </div>
          </motion.button>
        ))}
      </SectionReveal>

      <PortfolioCaseOverlay work={activeWork} onClose={() => setActiveSlug(null)} />
    </section>
  )
}
