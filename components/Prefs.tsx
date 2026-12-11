"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./Icon";

// Theme and motion live on <html data-theme data-motion>. app/layout.tsx sets them before paint from
// localStorage, or from the system setting when the visitor hasn't chosen.
type Key = "theme" | "motion";

const subscribe = (onChange: () => void) => {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
  return () => mo.disconnect();
};

function usePref(key: Key) {
  return useSyncExternalStore(subscribe, () => document.documentElement.dataset[key], () => undefined);
}

function setPref(key: Key, value: string) {
  document.documentElement.dataset[key] = value;
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage blocked: the choice still holds for this page
  }
}

/** Theme and motion buttons, stacked small at the bottom left of every page. Like the marquee's Pause button
    (handoff "Marquee pause"), each icon and name says what the button will do. */
export function Prefs() {
  const dark = usePref("theme") === "dark";
  const still = usePref("motion") === "reduce";
  return (
    <div className="prefs" role="group" aria-label="Display settings">
      <button type="button" className="prefs__btn" onClick={() => setPref("theme", dark ? "light" : "dark")}>
        <Icon name={dark ? "sun" : "moon"} size={20} />
        <span className="visually-hidden">{dark ? "Switch to light theme" : "Switch to dark theme"}</span>
      </button>
      <button type="button" className="prefs__btn" aria-pressed={still} onClick={() => setPref("motion", still ? "full" : "reduce")}>
        <Icon name={still ? "play" : "pause"} size={20} />
        <span className="visually-hidden">{still ? "Play animations" : "Pause animations"}</span>
      </button>
    </div>
  );
}
