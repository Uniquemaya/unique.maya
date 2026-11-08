import { useLanguage } from '../../lib/i18n/LanguageContext'

// Compact RU/EN toggle — active language reads bright, inactive dim, a thin
// "/" divider between them. Each half is its own button so mobile tap
// targets stay comfortably ≥44px without inflating the visual size.
export default function LanguageSwitch({ className = '' }) {
  const { lang, setLang, t } = useLanguage()

  const optionClass = (value) =>
    `flex min-h-11 min-w-[2.25rem] items-center justify-center font-sans text-[13px] tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-silver ${
      lang === value ? 'text-platinum' : 'text-silver-dim hover:text-silver'
    }`

  return (
    <div
      role="group"
      aria-label={t.nav.langSwitchAria(lang === 'ru' ? 'en' : 'ru')}
      className={`flex items-center ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('ru')}
        aria-pressed={lang === 'ru'}
        data-cursor-magnet
        className={optionClass('ru')}
      >
        RU
      </button>
      <span className="text-silver-dim/50" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        data-cursor-magnet
        className={optionClass('en')}
      >
        EN
      </button>
    </div>
  )
}
