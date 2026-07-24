import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useIsTouchDevice } from '../../hooks/useIsTouchDevice'

const springConfig = { stiffness: 140, damping: 26, mass: 0.8 }

export default function MagneticButton({ as: Component = 'a', variant = 'primary', className = '', children, ...props }) {
  const ref = useRef(null)
  const isTouch = useIsTouchDevice()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMove = (e) => {
    if (isTouch || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * 0.22)
    y.set(relY * 0.3)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const base =
    'inline-flex items-center justify-center rounded-[2px] font-sans text-[13px] tracking-[0.06em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver'
  const variants = {
    primary:
      'bg-milk px-8 py-4 text-obsidian hover:bg-silver w-full justify-center md:w-auto',
    secondary:
      'border border-silver/45 px-8 py-4 text-platinum hover:border-silver hover:bg-white/[0.04] w-full justify-center md:w-auto',
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="w-full md:w-auto"
    >
      <Component className={`${base} ${variants[variant]} ${className}`} {...props}>
        {children}
      </Component>
    </motion.div>
  )
}
