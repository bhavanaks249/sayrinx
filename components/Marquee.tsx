"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** Moving phrases with a required Pause button (WCAG 2.2.2). Also pauses on hover and focus. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const [paused, setPaused] = useState(false);
  const row = (hidden: boolean) => (
    <ul className="marquee__row list-reset" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
  return (
    <section className="panel marquee" aria-label={label} data-paused={paused || undefined}>
      <div className="marquee__viewport">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button
        type="button"
        className="icon-btn marquee__pause"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <Icon name={paused ? "play" : "pause"} />
        <span className="visually-hidden">{paused ? "Play moving text" : "Pause moving text"}</span>
      </button>
    </section>
  );
}
