import SectionReveal from '../common/SectionReveal'
import { useLanguage } from '../../lib/i18n/LanguageContext'

export default function Process() {
  const { t } = useLanguage()
  const { eyebrow, title, steps } = t.process

  return (
    <section id="process" className="relative bg-obsidian py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {title}
        </h2>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 grid grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8 md:mt-16 md:grid-cols-5 md:gap-5 md:px-16 lg:px-24"
      >
        {steps.map((s) => (
          <div key={s.n} className="border-t border-silver/20 pt-5">
            <span className="font-serif text-xl font-light text-silver-dim">{s.n}</span>
            <h3 className="mt-3 font-serif text-xl font-light text-platinum">{s.title}</h3>
            <p className="mt-2 font-sans text-[14px] leading-relaxed text-silver">{s.text}</p>
          </div>
        ))}
      </SectionReveal>
    </section>
  )
}
