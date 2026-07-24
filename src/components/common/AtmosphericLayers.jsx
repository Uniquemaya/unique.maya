import { useMemo } from 'react'

// Deterministic pseudo-random so SSR/CSR and re-renders stay stable.
function seededRandom(seed) {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function useAmbientStars(count, seed) {
  return useMemo(() => {
    const rand = seededRandom(seed)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: `${(rand() * 88 + 4).toFixed(2)}%`,
      left: `${(rand() * 94 + 3).toFixed(2)}%`,
      size: (rand() * 1.4 + 0.6).toFixed(2),
      duration: (rand() * 3 + 3.5).toFixed(2),
      delay: (rand() * 4).toFixed(2),
      opacity: (rand() * 0.35 + 0.25).toFixed(2),
    }))
  }, [count, seed])
}

/**
 * The obsidian/silver atmosphere shared by Hero and the mirrored Contact
 * finale: drifting cold glow, deep vignette, twinkling star particles and
 * a barely-perceptible film grain. `withGlow` toggles the upper-right silver
 * light bloom (Hero only — Contact keeps it darker/quieter).
 */
export default function AtmosphericLayers({ starCount = 60, seed = 42, withGlow = true }) {
  const stars = useAmbientStars(starCount, seed)

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {withGlow && (
        <div
          className="hero-light-drift absolute -right-1/4 -top-1/4 h-[70%] w-[70%] rounded-full opacity-40"
          style={{
            background:
              'radial-gradient(circle, color-mix(in srgb, var(--color-silver) 22%, transparent) 0%, color-mix(in srgb, var(--color-silver) 5%, transparent) 45%, transparent 72%)',
            filter: 'blur(20px)',
          }}
        />
      )}

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 100% at 50% 55%, transparent 42%, rgba(0,0,0,0.55) 82%, rgba(0,0,0,0.82) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 30%, transparent 62%, rgba(0,0,0,0.65) 100%)',
        }}
      />

      <div className="absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="hero-star absolute rounded-full bg-platinum"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              '--dur': `${s.duration}s`,
              '--delay': `${s.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-grain-layer absolute -inset-[10%] mix-blend-overlay" style={{ opacity: 0.045 }} />
    </div>
  )
}
