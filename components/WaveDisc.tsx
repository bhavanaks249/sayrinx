import { useId } from "react";
import { LogoMark } from "./Logo";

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

// With the logo, the mark fills the disc and its negative space is the bird. The waves become plumage there: they
// follow the wing's lower edge and deepen towards the tail, so the orange mark never meets an orange wave.
const PLUMAGE = [
  { d: "M40 110C52 86 60 68 74 61S96 56 112 46V140H40Z", y: 61, color: "var(--p100)" },
  { d: "M42.2 115.6C54.2 91.6 62.2 73.6 76.2 66.6S98.2 61.6 114.2 51.6V140H42.2Z", y: 66.6, color: "var(--p200)" },
  { d: "M44.4 121.2C56.4 97.2 64.4 79.2 78.4 72.2S100.4 67.2 116.4 57.2V140H44.4Z", y: 72.2, color: "var(--p300)" },
  { d: "M46.6 126.8C58.6 102.8 66.6 84.8 80.6 77.8S102.6 72.8 118.6 62.8V140H46.6Z", y: 77.8, color: "var(--p400)" },
  { d: "M48.8 132.4C60.8 108.4 68.8 90.4 82.8 83.4S104.8 78.4 120.8 68.4V140H48.8Z", y: 83.4, color: "var(--p600)" },
];

/** Decorative: the loader and intro name themselves where they are used (a status message or busy label). */
export function WaveDisc({ className, logo = false }: { className?: string; logo?: boolean }) {
  const layers = logo ? PLUMAGE : LAYERS;
  const id = useId().replace(/:/g, "");
  return (
    // The box is 110 wide: the disc (r 50) plus the ring (r 53, 3 wide) around it.
    <svg viewBox="-5 -5 110 110" className={`wave-disc ${className ?? ""}`} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx="50" cy="50" r={logo ? 48.7 : 49} /> {/* a hair inside the mark, so no pale rim shows around it */}
        </clipPath>
        <filter id={`${id}-f`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        {layers.map((l, i) => (
          <linearGradient key={i} id={`${id}-g${i}`} gradientUnits="userSpaceOnUse" x1={logo ? 60 : 34} y1={l.y - 12} x2={logo ? 96 : 70} y2={l.y + 34}>
            <stop offset="0" style={{ stopColor: l.color }} />
            <stop offset="0.45" style={{ stopColor: l.color, stopOpacity: 0.9 }} />
            <stop offset="1" style={{ stopColor: l.color, stopOpacity: logo ? 0.6 : 0 }} /> {/* the plumage has less room, so it keeps its colour */}
          </linearGradient>
        ))}
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="100" height="100" style={{ fill: "var(--n100)" }} />
        <g filter={`url(#${id}-f)`}>
          {layers.map((l, i) => (
            <path key={i} d={l.d} fill={`url(#${id}-g${i})`} className="wave-disc__layer" style={{ animationDelay: `${i * 90}ms` }} />
          ))}
        </g>
      </g>
      {logo && <LogoMark transform="translate(50 50) scale(.098) translate(-645.85 -645.91)" />}
      <circle cx="50" cy="50" r="53" className="wave-disc__track" />
      <circle cx="50" cy="50" r="53" className="wave-disc__ring" pathLength={100} />
    </svg>
  );
}
