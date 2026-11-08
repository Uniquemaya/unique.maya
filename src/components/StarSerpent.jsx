import { useEffect, useMemo, useRef } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useIsTouchDevice } from '../hooks/useIsTouchDevice'
import { useIsMobileViewport } from '../hooks/useIsMobileViewport'

function seededRandom(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

// Stable per-point attributes. Positions are derived fresh each frame from
// (t, w, h) so resizing never needs a re-roll of the randomness.
function buildPoints(count, extraCount, seed) {
  const rand = seededRandom(seed)
  const serpent = Array.from({ length: count }, (_, i) => ({
    t: count === 1 ? 0.5 : i / (count - 1),
    phaseX: rand() * Math.PI * 2,
    phaseY: rand() * Math.PI * 2,
    freq: 0.12 + rand() * 0.1,
    floatAmp: 3 + rand() * 4,
    size: 1.1 + rand() * 1.6,
    seedAngle: rand() * Math.PI * 2,
    lineDelay: i * 140,
    twinkleFreq: 0.5 + rand() * 1.3,
    twinklePhase: rand() * Math.PI * 2,
  }))
  const ambient = Array.from({ length: extraCount }, () => ({
    t: rand(),
    jitterX: (rand() - 0.5) * 0.55,
    jitterY: (rand() - 0.5) * 0.7,
    phaseX: rand() * Math.PI * 2,
    phaseY: rand() * Math.PI * 2,
    freq: 0.1 + rand() * 0.12,
    floatAmp: 2 + rand() * 3,
    size: 0.8 + rand() * 1.2,
    seedAngle: rand() * Math.PI * 2,
    twinkleFreq: 0.5 + rand() * 1.3,
    twinklePhase: rand() * Math.PI * 2,
  }))
  return { serpent, ambient }
}

// Elongated silhouette that tapers at head and tail — constellation, not a
// literal snake illustration. Coordinates are in the local (w, h) box of
// wherever the serpent is currently anchored.
function serpentBase(t, w, h) {
  const envelope = Math.sin(Math.PI * t) ** 0.6
  return {
    x: w * (0.1 + 0.8 * t),
    y: h * 0.5 + Math.sin(t * Math.PI * 2.1 + 0.6) * h * 0.28 * envelope,
  }
}

function drawStars(ctx, meta, pts, alpha, sizeMul, isMobile, tSec) {
  if (alpha <= 0) return
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]
    const m = meta[i]
    const twinkle = tSec === undefined ? 1 : 0.6 + 0.4 * Math.sin(tSec * m.twinkleFreq + m.twinklePhase)
    const a = alpha * twinkle
    if (a <= 0.02) continue
    const size = m.size * sizeMul * (isMobile ? 0.85 : 1)
    ctx.beginPath()
    ctx.fillStyle = `rgba(231,233,238,${a})`
    ctx.shadowColor = 'rgba(199,204,214,0.8)'
    ctx.shadowBlur = size * 2.2
    ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.shadowBlur = 0
}

function drawLines(ctx, pts, meta, alpha, elapsed) {
  if (alpha <= 0) return
  ctx.lineWidth = 0.6
  ctx.strokeStyle = `rgba(199,204,214,${alpha * 0.55})`
  ctx.shadowColor = 'rgba(199,204,214,0.5)'
  ctx.shadowBlur = 4
  for (let i = 0; i < pts.length - 1; i++) {
    let segProgress = 1
    if (elapsed !== undefined) {
      const localStart = 900 + meta[i].lineDelay
      segProgress = Math.min(1, Math.max(0, (elapsed - localStart) / 1700))
    }
    if (segProgress <= 0) continue
    const a = pts[i]
    const b = pts[i + 1]
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(a.x + (b.x - a.x) * segProgress, a.y + (b.y - a.y) * segProgress)
    ctx.stroke()
  }
  ctx.shadowBlur = 0
}

/**
 * The site's authorial symbol — a constellation shaped like a serpent.
 * Mounted once at the app root as a fixed full-viewport overlay so its
 * motion reads as a single continuous thread through the entire scroll:
 * it forms in the Hero, drifts slowly down with a gentle sway while the
 * portfolio/story/services sections scroll past underneath, dissolves into
 * drifting star-dust before the footer, and re-gathers into a dim
 * constellation behind the contact section — a mirrored bookend to Hero.
 */
export default function StarSerpent() {
  const canvasRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const isTouch = useIsTouchDevice()
  const isMobile = useIsMobileViewport()

  const pointCount = isMobile ? 9 : 16
  const ambientCount = isMobile ? 5 : 11
  const points = useMemo(() => buildPoints(pointCount, ambientCount, 7), [pointCount, ambientCount])

  const scrollProgressRef = useRef(0)
  const { scrollYProgress } = useScroll()
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollProgressRef.current = v
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let vw = 0
    let vh = 0
    let dpr = 1

    const resize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(vw * dpr))
      canvas.height = Math.max(1, Math.round(vh * dpr))
      canvas.style.width = `${vw}px`
      canvas.style.height = `${vh}px`
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: -9999, y: -9999 }
    const onPointerMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    if (!isTouch && !reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }

    // Local box the serpent silhouette is drawn/anchored within, positioned
    // as a percentage of the viewport so it travels down the page as the
    // user scrolls while always staying inside the fixed viewport frame.
    // Sized/anchored to clear the hero portrait's centered face — tucked
    // into the top-right corner on first paint, only growing into its full
    // sway once it has drifted down past the headline/face zone.
    const boxW = () => (isMobile ? vw * 0.34 : vw * 0.3)
    const boxH = () => (isMobile ? vh * 0.22 : vh * 0.5)

    function anchorFor(progress) {
      // 0 - 0.08: tucked into the Hero's top-right corner, clear of the face.
      // 0.08 - 0.82: slow descent with side-to-side sway through the page.
      // 0.82 - 1: settles low, ready for the dissolve/reform finale.
      const travel = smoothstep(0.08, 0.82, progress)
      const topPct = 0.04 + travel * 0.66
      const sway = Math.sin(progress * Math.PI * 5) * (isMobile ? 0.03 : 0.05)
      const rightPct = (isMobile ? 0.04 : 0.03) + sway
      return {
        x: vw - boxW() - vw * Math.max(0.01, rightPct),
        y: vh * topPct,
      }
    }

    let visible = !document.hidden
    const onVisibility = () => {
      visible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    let rafId = null
    const start = performance.now()
    const overallAlpha = isMobile ? 0.55 : 0.85

    const drawFrame = (tSec, elapsed) => {
      const progress = scrollProgressRef.current
      const w = boxW()
      const h = boxH()
      const anchor = anchorFor(progress)

      // Dissolve near the footer, then partially re-gather for the mirrored
      // contact-section ending.
      const scatterOut = smoothstep(0.86, 0.95, progress)
      const regather = smoothstep(0.95, 1, progress)
      const dissolve = Math.max(0, scatterOut - regather * 0.85)
      const introStarFade = Math.min(1, elapsed / 1100)
      const travelFade = 1 - smoothstep(0.1, 0.3, progress) * (isMobile ? 0.55 : 0.4)
      const endGlow = regather * 0.5
      const alphaMul = Math.max(introStarFade * travelFade, endGlow) * overallAlpha

      const serpentPts = points.serpent.map((p) => {
        const base = serpentBase(p.t, w, h)
        let dx = Math.sin(tSec * p.freq * 6 + p.phaseX) * p.floatAmp
        let dy = Math.cos(tSec * p.freq * 5 + p.phaseY) * p.floatAmp * 0.7

        if (progress < 0.08) {
          const ddx = anchor.x + base.x + dx - mouse.x
          const ddy = anchor.y + base.y + dy - mouse.y
          const dist = Math.hypot(ddx, ddy)
          if (dist < 240) {
            const factor = (1 - dist / 240) * 16
            dx += (ddx / (dist || 1)) * factor
            dy += (ddy / (dist || 1)) * factor
          }
        }

        if (dissolve > 0) {
          dx += Math.cos(p.seedAngle) * dissolve * 160
          dy += dissolve * dissolve * 220 + Math.sin(p.seedAngle) * dissolve * 50
        }
        return { x: anchor.x + base.x + dx, y: anchor.y + base.y + dy }
      })

      drawLines(ctx, serpentPts, points.serpent, Math.max(0, (1 - dissolve * 1.6) * alphaMul), progress < 0.08 ? elapsed : undefined)
      drawStars(ctx, points.serpent, serpentPts, Math.max(0, 1 - dissolve) * alphaMul, 1, isMobile, tSec)

      const ambientPts = points.ambient.map((p) => {
        const base = serpentBase(p.t, w, h)
        let dx = base.x + p.jitterX * w * 0.3 + Math.sin(tSec * p.freq * 6 + p.phaseX) * p.floatAmp
        let dy = base.y + p.jitterY * h * 0.5 + Math.cos(tSec * p.freq * 5 + p.phaseY) * p.floatAmp * 0.7
        if (dissolve > 0) {
          dx += Math.cos(p.seedAngle) * dissolve * 120
          dy += dissolve * dissolve * 200
        }
        return { x: anchor.x + dx, y: anchor.y + dy }
      })
      drawStars(ctx, points.ambient, ambientPts, Math.max(0, 1 - dissolve) * alphaMul * 0.6, 0.6, isMobile, tSec)
    }

    if (reducedMotion) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, vw, vh)
      drawFrame(0, 1200)
    } else {
      const frame = (now) => {
        rafId = requestAnimationFrame(frame)
        if (!visible) return
        const elapsed = now - start
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, vw, vh)
        drawFrame(elapsed / 1000, elapsed)
      }
      rafId = requestAnimationFrame(frame)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      if (!isTouch) window.removeEventListener('pointermove', onPointerMove)
    }
  }, [points, isTouch, isMobile, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[8] h-screen w-screen"
    />
  )
}
