import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

// Bite geometry: 44px button + 8px gap, inner corner radius 30 (button radius + gap), ears 20.
const BITE = 52;
const INNER_R = 30;
const EAR = 20;
const STEPS = 8; // segments per quarter arc: under 0.15px from a true curve

/** Points (dx, dy) measured from the notched corner, tracing the card's edge around the bite. */
function bitePoints(): [number, number][] {
  const pts: [number, number][] = [];
  const arc = (cx: number, cy: number, r: number, from: number, to: number, sx: number, sy: number) => {
    for (let i = 0; i <= STEPS; i++) {
      const t = ((from + ((to - from) * i) / STEPS) * Math.PI) / 180;
      pts.push([cx + sx * r * Math.cos(t), cy + sy * r * Math.sin(t)]);
    }
  };
  // Ear where the outer edge turns into the bite (convex for the card).
  arc(EAR, BITE + EAR, EAR, 0, 90, -1, -1);
  // Inner corner of the bite (concave for the card).
  arc(BITE - INNER_R, BITE - INNER_R, INNER_R, 270, 180, -1, -1);
  // Ear where the bite returns to the other edge.
  arc(BITE + EAR, EAR, EAR, 0, 90, -1, -1);
  return pts;
}

/**
 * The card's shape as a clip-path polygon. A polygon clips at paint time as geometry, so there is
 * no hairline at the card's edges. A CSS mask is drawn as a separate layer and leaked a 1px sliver
 * there at fractional pixel positions.
 */
function clipFor(corner: "br" | "tr") {
  const px = (n: number) => `${Math.round(n * 100) / 100}px`;
  const x = (dx: number) => `calc(100% - ${px(dx)})`;
  const y = (dy: number) => (corner === "br" ? `calc(100% - ${px(dy)})` : px(dy));
  const edge = corner === "br" ? ["0 0", "100% 0"] : ["0 100%", "100% 100%"];
  const last = corner === "br" ? "0 100%" : "0 0";
  const bite = bitePoints().map(([dx, dy]) => `${x(dx)} ${y(dy)}`);
  return `polygon(${[...edge, ...bite, last].join(", ")})`;
}

const clips = { br: clipFor("br"), tr: clipFor("tr") };

/**
 * A card with a real corner cut-out holding a round arrow button.
 * Card and button are one link: one focus stop, and hover and focus light up both.
 * The button sits beside the card, not inside it, so the card's clip doesn't hide it.
 */
export function NotchCard({
  corner,
  href,
  label,
  className = "",
  children,
}: {
  corner: "br" | "tr";
  href: string;
  /** Link name for screen readers: usually the card's heading. */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`notched notched--${corner}`} aria-label={label}>
      <div className={`card ${className}`} style={{ clipPath: clips[corner] }}>
        {children}
      </div>
      <span className="icon-btn notched__btn" aria-hidden="true">
        <Icon name="arrow-right" />
      </span>
    </Link>
  );
}
