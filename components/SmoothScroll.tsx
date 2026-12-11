"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** Smooth, gliding wheel scrolling (Lenis). Runs only while motion is on: the motion toggle or the system's
    reduced-motion setting (both land on <html data-motion>) removes it, and the page scrolls natively. */
export function SmoothScroll() {
  useEffect(() => {
    const html = document.documentElement;
    let lenis: Lenis | null = null;
    const sync = () => {
      const on = html.dataset.motion !== "reduce";
      if (on && !lenis)
        lenis = new Lenis({
          autoRaf: true,
          anchors: true, // Lenis reads scroll-padding-top (base.css), so jump links clear the sticky header
          allowNestedScroll: true, // the chat log and other inner scrollers keep native scrolling
          stopInertiaOnNavigate: true,
        });
      else if (!on && lenis) {
        lenis.destroy();
        lenis = null;
      }
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["data-motion"] });
    return () => {
      mo.disconnect();
      lenis?.destroy();
    };
  }, []);

  return null;
}
