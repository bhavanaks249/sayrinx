"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { startRefraction, type Lens } from "./refraction";
import faceted from "@/assets/patterns/lens-faceted.svg";
import lenticular from "@/assets/patterns/lens-lenticular.svg";
import modular from "@/assets/patterns/lens-modular.svg";
import organic from "@/assets/patterns/lens-organic.svg";

// Brand patterns, exported from Figma (Brand page: lenses 10:309, presets 15:128), so the site matches the source.
// One lens per page: Landing = Faceted (+ the Ember slice of it in the CTA), Pricing = Modular, Contact = Organic,
// Behind the Voice = Lenticular (its feather columns echo the lyrebird's tail).
// assets/patterns/ also keeps the unused lenses and presets as sources for the refraction shaders.
const NEUTRAL = ["#131313", "#302D2B", "#514D49", "#756F6A", "#9B958F", "#BEB7B1", "#DED7D1", "#F2EBE5", "#FFF9F4"];

// lens values follow the presets in design/shaders/refraction-lab.html
const kinds: Record<string, { src: StaticImageData; position?: string; lens: Lens }> = {
  faceted: { src: faceted, lens: { lens: 1, source: 0, slice: 0, strength: 0.6, cell: 120, angle: 0, step: 0, phase: 0, spread: 0.75 } },
  // S2 "Sweep · lenticular": ember rings with dark gaps, centred below the right of the strip so they sweep across it
  ember: { src: faceted, lens: { lens: 2, source: 1, slice: 5, strength: 0, cell: 160, angle: 0, step: 0, phase: 0.75, spread: 0.5, center: [0.92, 1.3] } }, // strength 0: the lens seams cut the rings; phase 0.75: scroll brings the light rings in as the CTA reaches mid-screen
  // the pale centre columns wash out on the dark CTA; show the orange end
  modular: { src: modular, position: "75% center", lens: { lens: 0, source: 0, slice: 0, strength: 1, cell: 64, angle: 45, step: 0, phase: 0.3 } },
  lenticular: { src: lenticular, lens: { lens: 2, source: 0, slice: 0, strength: 0.8, cell: 120, angle: 0, step: 0, phase: 0 } },
  organic: { src: organic, lens: { lens: 3, source: 0, slice: 0, strength: 0.9, cell: 120, angle: 0, step: 0, phase: 0 } }, // step 0: smooth waves, not stairs
};

export function Pattern({ kind, className }: { kind: "faceted" | "ember" | "modular" | "organic" | "lenticular"; className?: string }) {
  const { src, position, lens } = kinds[kind];
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    let stop: (() => void) | null = null;
    try {
      stop = startRefraction(canvas.current!, lens);
    } catch (e) {
      console.warn("Refraction shader failed, showing the static pattern.", e);
    }
    setLive(!!stop); // no WebGL2 or a failed compile: keep the static export
    return stop ?? undefined;
  }, [lens]);
  return (
    <>
      <canvas ref={canvas} className={`pattern ${className ?? ""}`} hidden={!live} aria-hidden="true" />
      {!live && (
        <Image
          src={src}
          alt=""
          fill
          sizes="50vw"
          className={`pattern ${className ?? ""}`}
          style={position ? { objectPosition: position } : undefined}
        />
      )}
    </>
  );
}

/** The feather band: 19 equal bands, N900 → N100, P400 at the centre, back to N900. */
export function FeatherBand({ className }: { className?: string }) {
  const bands = [...NEUTRAL, "#F18032", ...NEUTRAL.slice().reverse()];
  return (
    <div className={`feather ${className ?? ""}`} aria-hidden="true">
      {bands.map((c, i) => (
        <span key={i} style={{ background: c }} />
      ))}
    </div>
  );
}
