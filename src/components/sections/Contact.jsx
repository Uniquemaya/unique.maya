import SectionReveal from '../common/SectionReveal'
import AtmosphericLayers from '../common/AtmosphericLayers'
import { contactLinks } from '../../lib/assets'
import { useLanguage } from '../../lib/i18n/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section
      id="contact"
      className="relative flex min-h-[90svh] flex-col justify-center overflow-hidden bg-obsidian py-24 text-milk"
      style={{ paddingBottom: 'max(4rem, calc(env(safe-area-inset-bottom) + 3rem))' }}
    >
      <AtmosphericLayers starCount={36} seed={91} withGlow={false} />

      <SectionReveal className="relative z-10 mx-auto w-full max-w-3xl px-5 text-center sm:px-8 md:px-16">
        <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim">{t.contact.eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-platinum sm:text-5xl md:text-6xl">
          {t.contact.headingLine1}
          <br />
          {t.contact.headingLine2Plain}
          <em className="italic text-silver">{t.contact.headingLine2Em}</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md font-sans text-[15px] leading-relaxed text-silver">{t.contact.text}</p>

        <div className="mt-12 flex flex-col items-center gap-4 font-sans text-[13px] tracking-[0.08em] sm:flex-row sm:justify-center">
          <a
            href={contactLinks.mailto}
            data-cursor-magnet
            aria-label={t.contact.mailAria}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] border border-silver/45 px-7 py-3.5 text-platinum transition-colors hover:border-silver hover:bg-white/[0.04] hover:text-milk focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver sm:w-auto"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5" aria-hidden="true">
              <path d="M3.5 5.5h17v13h-17z" strokeLinejoin="round" />
              <path d="M4 6l8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Mail
          </a>
          <a
            href={contactLinks.telegram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-magnet
            aria-label={t.contact.telegramAria}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] border border-silver/45 px-7 py-3.5 text-platinum transition-colors hover:border-silver hover:bg-white/[0.04] hover:text-milk focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver sm:w-auto"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5" aria-hidden="true">
              <path
                d="M3.5 12.5l16-7.2-3 15-5-3.8-2.6 2.6-.4-4 9-7.8-11 6.3-3-1.1z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Telegram
          </a>
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-magnet
            aria-label={t.contact.instagramAria}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-[2px] border border-silver/45 px-7 py-3.5 text-platinum transition-colors hover:border-silver hover:bg-white/[0.04] hover:text-milk focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver sm:w-auto"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" strokeLinejoin="round" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
        </div>
      </SectionReveal>

      <p className="relative z-10 mt-20 text-center font-sans text-[11px] tracking-[0.15em] text-silver-dim">
        {t.contact.copyright(new Date().getFullYear())}
      </p>
    </section>
  )
}
