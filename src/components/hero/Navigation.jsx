import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useLanguage } from '../../lib/i18n/LanguageContext'
import LanguageSwitch from '../common/LanguageSwitch'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()
  const { t } = useLanguage()

  const links = [
    { href: '#works', label: t.nav.works },
    { href: '#story', label: t.nav.story },
    { href: '#contact', label: t.nav.contact },
  ]

  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 24)
  })

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 0.8, 0.24, 1], delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,padding,border-color] duration-500 ${
        scrolled
          ? 'border-b border-silver/20 bg-obsidian/70 py-3 backdrop-blur-md'
          : 'border-b border-transparent py-5 md:py-7'
      }`}
      style={{ paddingTop: `max(env(safe-area-inset-top), ${scrolled ? '0.75rem' : '1.25rem'})` }}
    >
      <nav
        aria-label={t.nav.mainNavAria}
        className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10"
      >
        <a
          href="#hero"
          data-cursor-magnet
          className="font-sans text-[13px] font-medium tracking-[0.24em] text-platinum focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
        >
          {t.nav.brand}
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor-magnet
                className="font-sans text-[13px] tracking-[0.08em] text-silver transition-colors hover:text-milk focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              aria-label={t.nav.startProject}
              data-cursor-magnet
              className="rounded-[2px] border border-silver/40 px-4 py-2 font-sans text-[12px] tracking-[0.1em] text-platinum transition-colors hover:border-silver hover:bg-silver/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
            >
              {t.nav.startProject}
            </a>
          </li>
          <li>
            <LanguageSwitch />
          </li>
        </ul>

        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            aria-label={menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            aria-expanded={menuOpen}
            aria-controls="hero-mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver"
          >
            <span
              className={`h-px w-5 bg-platinum transition-transform duration-300 ${menuOpen ? 'translate-y-[3px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-5 bg-platinum transition-transform duration-300 ${menuOpen ? '-translate-y-[3px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="hero-mobile-menu"
          className="mx-5 mt-4 flex flex-col gap-4 border-t border-silver/15 pt-4 md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm tracking-[0.08em] text-silver"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="w-fit rounded-[2px] border border-silver/40 px-4 py-2 font-sans text-xs tracking-[0.1em] text-platinum"
          >
            {t.nav.startProject}
          </a>
        </div>
      )}
    </motion.header>
  )
}
