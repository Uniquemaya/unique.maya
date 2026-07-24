import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { luxEase } from '../../lib/motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useIsMobileViewport } from '../../hooks/useIsMobileViewport'

/**
 * Shared "expensive" entrance for every section below the fold: fade + very
 * slight blur on desktop, fade-only on mobile (blur filters are costly to
 * composite and can tank FPS on iPhone Safari during scroll).
 */
export default function SectionReveal({ as: Component = 'section', className = '', children, ...props }) {
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useIsMobileViewport()
  // Memoized so the motion-wrapped tag keeps a stable identity across
  // re-renders — recreating it every render would remount all children.
  const MotionComponent = useMemo(() => motion(Component), [Component])

  if (reducedMotion) {
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    )
  }

  return (
    <MotionComponent
      className={className}
      initial={{ opacity: 0, filter: isMobile ? 'blur(0px)' : 'blur(10px)', y: 24 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: isMobile ? 0.8 : 1.2, ease: luxEase }}
      {...props}
    >
      {children}
    </MotionComponent>
  )
}
