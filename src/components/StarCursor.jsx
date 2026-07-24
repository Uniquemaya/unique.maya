import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useIsTouchDevice } from '../hooks/useIsTouchDevice'

/**
 * Site-wide decorative cursor: a small glowing star that gently magnets
 * toward any element marked `data-cursor-magnet`. Mounted once at the app
 * root so it tracks the pointer across every section, not just Hero. Never
 * the sole carrier of information — purely additive to the native pointer,
 * and disabled entirely on touch devices / prefers-reduced-motion.
 */
export default function StarCursor() {
  const reducedMotion = usePrefersReducedMotion()
  const isTouch = useIsTouchDevice()
  const active = !isTouch && !reducedMotion

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const scale = useMotionValue(1)
  const rotate = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.4 })
  const springScale = useSpring(scale, { stiffness: 220, damping: 20 })

  const starRef = useRef(null)

  useEffect(() => {
    if (!active) return

    document.documentElement.classList.add('star-cursor-active')

    const onMove = (e) => {
      const magnet = e.target.closest?.('[data-cursor-magnet]')
      if (magnet) {
        const rect = magnet.getBoundingClientRect()
        x.set(rect.left + rect.width / 2 - 10)
        y.set(rect.top + rect.height / 2 - 10)
        scale.set(1.9)
      } else {
        x.set(e.clientX - 10)
        y.set(e.clientY - 10)
        scale.set(1)
      }
      if (starRef.current) starRef.current.style.opacity = '1'
    }
    const onLeave = () => {
      if (starRef.current) starRef.current.style.opacity = '0'
    }

    let raf = null
    const spin = () => {
      // Slow, barely-perceptible glint (deg/frame) — never a fast/showy spin.
      rotate.set(rotate.get() + 0.045)
      raf = requestAnimationFrame(spin)
    }
    raf = requestAnimationFrame(spin)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      document.documentElement.classList.remove('star-cursor-active')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [active, x, y, scale, rotate])

  if (!active) return null

  return (
    <motion.div
      ref={starRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] h-5 w-5 opacity-0"
      style={{ x: springX, y: springY, scale: springScale }}
    >
      <motion.svg
        viewBox="0 0 24 24"
        className="h-full w-full"
        style={{ rotate, filter: 'drop-shadow(0 0 5px rgba(231,233,238,0.85)) drop-shadow(0 0 10px rgba(199,204,214,0.5))' }}
      >
        <path
          d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
          fill="var(--color-platinum)"
        />
      </motion.svg>
    </motion.div>
  )
}
