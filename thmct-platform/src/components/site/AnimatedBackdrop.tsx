/**
 * Decorative animated SVG shapes for a hero or section backdrop.
 * Pure CSS/SVG — no JS. Positioned absolutely; pointer-events-none so it
 * never captures clicks. Call this inside a `relative overflow-hidden`
 * parent and the shapes will drift across the background.
 *
 * All motion is defined in globals.css keyframes (koruDrift / koruPulse /
 * shapeFloat) and is disabled under prefers-reduced-motion.
 */
export function AnimatedBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top-right large teal koru */}
      <svg
        className="absolute -top-16 right-[-4rem] h-72 w-72 text-teal/15 animate-[koruDrift_22s_ease-in-out_infinite]"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M50 50 m-32 0 a32 32 0 1 1 64 0 a32 32 0 1 1 -48 0 a16 16 0 1 1 24 0" />
      </svg>

      {/* Bottom-left soft yellow pulse */}
      <svg
        className="absolute bottom-[-2rem] left-[-3rem] h-56 w-56 text-gold/20 animate-[koruPulse_10s_ease-in-out_infinite]"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <circle cx="50" cy="50" r="40" />
      </svg>

      {/* Middle-left green koru outline */}
      <svg
        className="absolute top-1/3 left-[6%] h-28 w-28 text-fern/25 animate-[shapeFloat_12s_ease-in-out_infinite]"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M50 50 m-28 0 a28 28 0 1 1 56 0 a28 28 0 1 1 -42 0 a14 14 0 1 1 20 0" />
      </svg>

      {/* Top-middle navy dot */}
      <span className="absolute top-14 left-1/3 block h-3 w-3 rounded-full bg-kawakawa/25 animate-[shapeFloat_9s_ease-in-out_infinite_reverse]" />
      {/* Bottom-right teal dot */}
      <span className="absolute bottom-20 right-1/4 block h-4 w-4 rounded-full bg-teal/30 animate-[shapeFloat_14s_ease-in-out_infinite]" />
      {/* Mid-right small yellow dot */}
      <span className="absolute top-1/2 right-[10%] block h-2.5 w-2.5 rounded-full bg-gold/60 animate-[koruPulse_5s_ease-in-out_infinite]" />
    </div>
  );
}
