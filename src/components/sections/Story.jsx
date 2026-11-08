import SectionReveal from '../common/SectionReveal'
import { useLanguage } from '../../lib/i18n/LanguageContext'

export default function Story() {
  const { t } = useLanguage()
  const { eyebrow, heading, paragraphs, stats, timeline } = t.story

  return (
    <section id="story" className="relative bg-graphite py-24 text-milk md:py-32">
      <SectionReveal className="relative z-10 px-5 sm:px-8 md:px-16 lg:px-24">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">{eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {heading}
        </h2>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-12 grid grid-cols-1 gap-12 px-5 sm:px-8 md:mt-16 md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-16 lg:px-24"
      >
        <div className="space-y-5 font-sans text-[15px] leading-relaxed text-silver md:text-base">
          <p>{paragraphs[0]}</p>
          <p>{paragraphs[1]}</p>
          <p>{paragraphs[2]}</p>
          <p className="text-platinum">{paragraphs[3]}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 self-start">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-serif text-3xl font-light text-platinum sm:text-4xl">{s.value}</p>
              <p className="mt-1 font-sans text-[13px] leading-snug text-silver-dim">{s.label}</p>
            </div>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal
        as="div"
        className="relative z-10 mt-14 px-5 sm:px-8 md:mt-20 md:px-16 lg:px-24"
      >
        <ol className="space-y-10 border-l border-silver/20 pl-6 md:space-y-12 md:pl-10">
          {timeline.map((item) => (
            <li key={item.period} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full bg-silver md:-left-[43px]" />
              <p className="font-sans text-[12px] uppercase tracking-[0.22em] text-silver-dim">
                {item.period}
              </p>
              <h3 className="mt-1.5 font-serif text-xl font-light text-platinum md:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl font-sans text-[15px] leading-relaxed text-silver">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </SectionReveal>
    </section>
  )
}
