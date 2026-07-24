import { useEffect, useRef, useState } from 'react'

// Plays a muted <video> while it's meaningfully visible in the viewport and
// pauses it otherwise; also exposes a manual toggle for click-to-pause.
export function useInViewVideo({ threshold = 0.5 } = {}) {
  const videoRef = useRef(null)
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (inView && !userPaused) {
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }, [inView, userPaused])

  const toggle = () => setUserPaused((p) => !p)

  return { videoRef, toggle, isPlaying: inView && !userPaused }
}
