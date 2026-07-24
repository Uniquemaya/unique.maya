import { motion } from 'framer-motion'
import { luxEase } from '../../lib/motion'

export default function ScrollIndicator({ reducedMotion }) {
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1, ease: luxEase, delay: reducedMotion ? 0 : 1.5 }}
      className="absolute bottom-[max(1.75rem,env(safe-area-inset-bottom))] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
    >
      <span className="hidden font-sans text-[11px] uppercase tracking-[0.3em] text-silver-dim md:block">
        Scroll
      </span>
      <div className="relative h-10 w-px overflow-hidden bg-silver/25 md:h-14">
        <span className="hero-scroll-dot absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-platinum" />
      </div>
    </motion.div>
  )
}
