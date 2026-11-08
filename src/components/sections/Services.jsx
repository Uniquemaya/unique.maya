import { useMemo, useState } from 'react'
import SectionReveal from '../common/SectionReveal'
import MagneticButton from '../hero/MagneticButton'
import { useLanguage } from '../../lib/i18n/LanguageContext'
import { getServices } from '../../lib/i18n/content'

function ServiceCard({ service, includesLabel }) {
  const [open, setOpen] = useState(false)
  const panelId = `service-${service.n}-items`

  return (
    <div className="py-8 md:py-10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        data-cursor-magnet
        className="grid w-full grid-cols-1 gap-3 text-left md:grid-cols-[auto_1fr_1.2fr_auto] md:items-baseline md:gap-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
      >
        <span className="font-serif text-2xl font-light text-silver-dim md:text-3xl">{service.n}</span>
        <h3 className="font-serif text-2xl font-light text-platinum md:text-3xl">{service.title}</h3>
        <p className="max-w-lg font-sans text-[15px] leading-relaxed text-silver">{service.tagline}</p>
        <span
          aria-hidden="true"
          className={`hidden h-8 w-8 shrink-0 items-center justify-center self-center rounded-full border border-silver/35 text-silver transition-transform duration-300 md:flex ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>

      <div
        id={panelId}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,0.8,0.24,1)] ${
          open ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden md:pl-[calc(2.5rem+1fr)]">
          <p className="mb-2 max-w-lg font-sans text-[11px] uppercase tracking-[0.2em] text-silver-dim/80 md:ml-[8%]">
            {includesLabel}
          </p>
          <ul className="max-w-lg space-y-2 border-l border-silver/20 pl-5 font-sans text-[14px] leading-relaxed text-silver-dim md:ml-[8%]">
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const { lang, t } = useLanguage()
  const services = useMemo(() => getServices(lang), [lang])

  return (
    <section id="services" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">{t.services.eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {t.services.title}
        </h2>
        <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-silver">{t.services.subtitle}</p>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 divide-y divide-silver/15 border-t border-silver/15 px-5 sm:px-8 md:mt-16 md:px-16 lg:px-24"
      >
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} includesLabel={t.services.includesLabel} />
        ))}
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 flex flex-col items-start gap-6 px-5 sm:px-8 md:mt-16 md:flex-row md:items-center md:justify-between md:px-16 lg:px-24"
      >
        <p className="font-sans text-[15px] leading-relaxed text-silver">{t.services.footerNote}</p>
        <MagneticButton as="a" href="#contact" variant="secondary" data-cursor-magnet aria-label={t.services.ctaAria}>
          {t.services.cta}
        </MagneticButton>
      </SectionReveal>
    </section>
  )
}
