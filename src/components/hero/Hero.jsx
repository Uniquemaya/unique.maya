import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroBackground from './HeroBackground'
import Navigation from './Navigation'
import ScrollIndicator from './ScrollIndicator'
import MagneticButton from './MagneticButton'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { heroStagger, revealVariants } from '../../lib/motion'

export default function Hero() {
  const heroRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero-bleed hero-root relative flex h-[100svh] min-h-[100svh] w-full flex-col overflow-hidden bg-obsidian text-milk ${
        reducedMotion ? 'motion-reduced' : ''
      }`}
    >
      <HeroBackground />
      <Navigation />

      <motion.div
        variants={heroStagger}
        initial="hidden"
        animate="visible"
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mt-auto flex flex-col gap-4 px-5 pb-[max(2rem,calc(env(safe-area-inset-bottom)+1.25rem))] sm:gap-5 sm:px-8 md:max-w-2xl md:gap-7 md:px-16 md:pb-28 lg:px-24"
      >
        <motion.p
          variants={revealVariants}
          className="font-sans text-[11px] uppercase tracking-[0.32em] text-silver-dim [text-shadow:0_2px_16px_rgba(0,0,0,0.65)] md:text-xs"
        >
          Maya Isaeva — Visual Director &amp; AI Creator
        </motion.p>

        <motion.h1
          variants={revealVariants}
          className="font-serif text-[clamp(1.7rem,5svh,2.6rem)] font-light leading-[1.08] tracking-[-0.01em] text-platinum [text-shadow:0_2px_20px_rgba(0,0,0,0.65)] sm:text-6xl sm:leading-[1.12] md:text-6xl lg:text-7xl"
        >
          <span className="md:hidden">
            Создаю
            <br />
            визуальные <em className="italic text-silver">миры</em>
            <br />
            на пересечении
            <br />
            fashion
            <br />
            <em className="italic text-silver">и технологий.</em>
          </span>
          <span className="hidden md:inline">
            Создаю визуальные <em className="italic text-silver">миры</em>
            <br />
            на пересечении fashion
            <br />
            <em className="italic text-silver">и технологий.</em>
          </span>
        </motion.h1>

        <motion.p
          variants={revealVariants}
          className="max-w-md font-sans text-[clamp(0.8rem,2.2svh,0.9375rem)] leading-snug text-silver [text-shadow:0_2px_16px_rgba(0,0,0,0.65)] sm:leading-relaxed md:text-base"
        >
          Кинематографичные AI-вселенные, рекламные концепции и визуальные
          истории — там, где технология становится инструментом режиссуры.
        </motion.p>

        <motion.div
          variants={revealVariants}
          className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-4"
        >
          <MagneticButton
            as="a"
            href="#works"
            variant="primary"
            data-cursor-magnet
            aria-label="Смотреть работы — перейти к портфолио"
          >
            Смотреть работы
          </MagneticButton>
          <MagneticButton
            as="a"
            href="#contact"
            variant="secondary"
            data-cursor-magnet
            aria-label="Обсудить проект — перейти к контактам"
          >
            Обсудить проект
          </MagneticButton>
        </motion.div>
      </motion.div>

      <ScrollIndicator reducedMotion={reducedMotion} />
    </section>
  )
}
