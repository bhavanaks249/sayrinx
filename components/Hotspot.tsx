"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";

/**
 * A 44px target with an "i" dot that opens a label card over a screen.
 * Place it on empty space beside what it explains, never over content.
 * Every hotspot's text is also written next to the screen, so nothing lives only here.
 */
export function Hotspot({
  x,
  y,
  title,
  body,
  side = "right",
}: {
  x: number; // % from left
  y: number; // % from top
  title: string;
  body: string;
  side?: "left" | "right" | "top";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  // Escape or a click outside closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={`hotspot hotspot--${side}`} style={{ left: `${x}%`, top: `${y}%` }} data-open={open || undefined}>
      <button type="button" className="hotspot__btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="hotspot__dot">
          <Icon name={open ? "close" : "info"} />
        </span>
        <span className="visually-hidden">Show: {title}</span>
      </button>
      <div id={id} className="hotspot__card" hidden={!open}>
        <p className="t-label-lg">{title}</p>
        <p className="t-body-sm">{body}</p>
      </div>
    </div>
  );
}
