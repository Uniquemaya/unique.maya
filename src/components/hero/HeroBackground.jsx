import { useIsMobileViewport } from '../../hooks/useIsMobileViewport'
import { heroMedia } from '../../lib/assets'
import AtmosphericLayers from '../common/AtmosphericLayers'

/**
 * Cinematic hero backdrop.
 *
 * Base layer is the real hero photo (heroMedia); a video can still be
 * dropped in later via `videoSrc`/`posterSrc` — it takes priority over the
 * still image when provided. The shared vignette/grain/glow/star stack
 * (AtmosphericLayers) sits on top either way, per the brief.
 */
export default function HeroBackground({ videoSrc, posterSrc }) {
  const isMobile = useIsMobileViewport()
  const fallbackImageSrc = isMobile ? heroMedia.mobile : heroMedia.desktop

  return (
    <div className="absolute inset-0 overflow-hidden bg-obsidian" aria-hidden="true">
      {videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: isMobile ? '65% 20%' : '50% 30%' }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <img
          src={fallbackImageSrc}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: isMobile ? '46% 50%' : '50% 28%' }}
          fetchPriority="high"
          decoding="async"
        />
      )}

      {/* low-key tonal wash over the photo — keeps it from reading "bright" */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 78% 18%, color-mix(in srgb, var(--color-graphite-soft) 55%, transparent) 0%, color-mix(in srgb, var(--color-obsidian) 60%, transparent) 45%, color-mix(in srgb, var(--color-obsidian) 78%, transparent) 78%)',
        }}
      />

      <AtmosphericLayers starCount={isMobile ? 42 : 90} seed={42} withGlow />

      {/* dedicated scrim behind the text block — a full-width bottom band
          (not a diagonal fade) so every line of the headline/subheadline is
          protected regardless of how wide it wraps, not just its left half */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(0deg, rgba(2,2,4,0.9) 0%, rgba(2,2,4,0.74) 24%, rgba(2,2,4,0.46) 44%, rgba(2,2,4,0.16) 60%, transparent 76%)',
        }}
      />
    </div>
  )
}
