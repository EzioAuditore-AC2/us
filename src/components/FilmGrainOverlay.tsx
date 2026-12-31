export function FilmGrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {/* Subtle 35mm analog film grain texture */}
      <svg
        className="film-grain-layer h-[112%] w-[112%] -translate-x-[6%] -translate-y-[6%] opacity-[0.045] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="analog-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#analog-film-grain)" />
      </svg>

      {/* Soft cinematic edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 58%, rgba(26, 14, 18, 0.22) 100%)',
        }}
      />
    </div>
  );
}
