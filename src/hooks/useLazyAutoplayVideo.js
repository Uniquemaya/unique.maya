import { useEffect, useRef, useState } from 'react'

// Powers every autoplay video preview card on the site:
// - the <video> element gets no `src` until it first comes near the
//   viewport (generous rootMargin), so dozens of cards don't all start
//   downloading metadata on page load;
// - once loaded, it plays muted+looped while meaningfully visible and
//   pauses the instant it scrolls out, mirroring the site's existing
//   AI Films reel behaviour.
export function useLazyAutoplayVideo({ threshold = 0.5 } = {}) {
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio > 0) setShouldLoad(true)
        setInView(entry.intersectionRatio >= threshold)
      },
      { threshold: [0, threshold], rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  useEffect(() => {
    const el = videoRef.current
    if (!el || !shouldLoad) return
    if (inView) {
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }, [inView, shouldLoad])

  return { videoRef, shouldLoad, isPlaying: inView && shouldLoad }
}
