import SectionReveal from '../common/SectionReveal'
import { useLanguage } from '../../lib/i18n/LanguageContext'

export default function Beliefs() {
  const { t } = useLanguage()
  const { eyebrow, title, paragraphs } = t.beliefs

  return (
    <section id="beliefs" className="relative bg-obsidian py-24 text-milk md:py-36">
      <SectionReveal className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8 md:px-16">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">{eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl">
          {title}
        </h2>

        <div className="mt-10 space-y-6 font-serif text-xl font-light leading-relaxed text-silver md:text-2xl">
          <p>
            {paragraphs[0][0]}
            <br />
            {paragraphs[0][1]}
          </p>
          <p>
            {paragraphs[1][0]}
            <br />
            {paragraphs[1][1]}
          </p>
          <p className="text-platinum">{paragraphs[2]}</p>
        </div>
      </SectionReveal>
    </section>
  )
}
