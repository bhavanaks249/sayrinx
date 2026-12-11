import { useId } from "react";

// Feather waves sweeping up from the bottom left, zoomed inside a circle (after the reference GIF the user
// supplied, 11 December 2026), with a loader ring tracing the circle's outline.
// Five layers, pale to deep, each with the GIF's S-shaped swell: strongest along its crest, fading towards the
// lower right, softened slightly at the edges. Each rises on its own delay so they ripple.
// The motion is CSS (base.css, "Wave disc"). Under reduced motion the waves hold the settled frame and the ring
// keeps spinning, because it shows that something is loading.
// `y` is roughly where the crest crosses the middle; each gradient runs from there, across the wave.
const LAYERS = [
  { d: "M-10 96C10 64 30 34 55 29S95 14 115 -1V115H-10Z", y: 30, color: "var(--p100)" },
  { d: "M-10 101C12 72 32 46 58 40S98 26 115 14V115H-10Z", y: 41, color: "var(--p200)" },
  { d: "M-10 106C14 80 34 56 60 51S100 39 115 30V115H-10Z", y: 52, color: "var(--p300)" },
  { d: "M-10 110C16 88 36 66 62 62S102 52 115 46V115H-10Z", y: 63, color: "var(--p400)" },
  { d: "M-10 122C14 108 34 94 58 90S100 84 115 80V115H-10Z", y: 91, color: "var(--p600)" }, // the thin deep sliver
];

/** Decorative: the loader and intro name themselves where they are used (a status message or busy label). */
export function WaveDisc({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    // The box is 110 wide: the disc (r 50) plus the ring (r 53, 3 wide) around it.
    <svg viewBox="-5 -5 110 110" className={`wave-disc ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx="50" cy="50" r="49" />
        </clipPath>
        <filter id={`${id}-f`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        {LAYERS.map((l, i) => (
          <linearGradient key={i} id={`${id}-g${i}`} gradientUnits="userSpaceOnUse" x1="34" y1={l.y - 12} x2="70" y2={l.y + 34}>
            <stop offset="0" style={{ stopColor: l.color }} />
            <stop offset="0.45" style={{ stopColor: l.color, stopOpacity: 0.9 }} />
            <stop offset="1" style={{ stopColor: l.color, stopOpacity: 0 }} />
          </linearGradient>
        ))}
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="100" height="100" style={{ fill: "var(--n100)" }} />
        <g filter={`url(#${id}-f)`}>
          {LAYERS.map((l, i) => (
            <path key={i} d={l.d} fill={`url(#${id}-g${i})`} className="wave-disc__layer" style={{ animationDelay: `${i * 90}ms` }} />
          ))}
        </g>
      </g>
      <circle cx="50" cy="50" r="53" className="wave-disc__track" />
      <circle cx="50" cy="50" r="53" className="wave-disc__ring" pathLength={100} />
    </svg>
  );
}
