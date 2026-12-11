"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// handoff "Animation / Motion": things fade in and move 16px as they enter the viewport. Only what reads
// better for it moves: section heads, card groups (staggered by motion/stagger) and the media half of a split
// layout, from its own side. Panels, forms, tables, carousels and anything above the fold stay still.
type Dir = "up" | "left" | "right";
const RULES: [selector: string, dir: Dir, stagger?: true][] = [
  [".section-head, .split-head, .steps__head, .faq__intro, .meet__intro, .story__copy, .cta__copy, .custom-plan > div, .compare h2", "up"],
  [".who, .meet__facts, .bento, .pipeline, .guardrails__list, .steps__list, .pricing-row, .help-cards, .words, .promises, .lessons", "up", true],
  [".story__photo, .contact__glass", "left"], // left column of a split
  [".dash__side", "right"], // right column of a split
];
const OFFSET: Record<Dir, string> = { up: "0, 16px", left: "-16px, 0", right: "16px, 0" };

export function Reveal() {
  const path = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const token = (n: string) => getComputedStyle(html).getPropertyValue(n).trim();
    // the CSS build may minify "520ms" to ".52s"
    const ms = (v: string, fallback: number) => (v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000) || fallback;
    const duration = ms(token("--motion-duration-expressive"), 520);
    const stagger = ms(token("--motion-stagger"), 80);
    // `enter` decelerates evenly; `expressive` covers most of the distance in the first frames and reads as a jump
    const easing = token("--motion-easing-enter") || "ease-out";
    const stacked = matchMedia("(max-width: 1023px)").matches; // splits stack, so everything rises

    const waiting = new Map<Element, Animation>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const a = waiting.get(e.target);
          if (!e.isIntersecting || !a) return;
          io.unobserve(e.target);
          waiting.delete(e.target);
          a.play();
          a.finished.then(() => a.cancel(), () => {}); // drop the fill so the element's own transitions come back
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    const hold = (el: Element, dir: Dir, delay: number) => {
      if (waiting.has(el) || el.getBoundingClientRect().top < innerHeight) return; // already on screen: leave it
      const from = OFFSET[stacked ? "up" : dir];
      const a = el.animate([{ opacity: 0, transform: `translate(${from})` }, { opacity: 1, transform: "none" }], { duration, delay, easing, fill: "both" });
      a.pause(); // held at the first frame until it scrolls in
      waiting.set(el, a);
      io.observe(el);
    };
    // Holds what is still below the fold. Runs on load and again whenever motion is switched back on.
    const arm = () => {
      if (html.dataset.motion === "reduce") return;
      for (const [selector, dir, staggered] of RULES)
        document.querySelectorAll(selector).forEach((el) =>
          staggered ? [...el.children].forEach((c, i) => hold(c, dir, i * stagger)) : hold(el, dir, 0),
        );
    };
    arm();

    // Reduced motion (or printing) shows everything at once.
    const showAll = () => {
      waiting.forEach((a, el) => (io.unobserve(el), a.cancel()));
      waiting.clear();
    };
    const mo = new MutationObserver(() => (html.dataset.motion === "reduce" ? showAll() : arm()));
    mo.observe(html, { attributes: true, attributeFilter: ["data-motion"] });
    addEventListener("beforeprint", showAll);

    return () => {
      mo.disconnect();
      io.disconnect();
      removeEventListener("beforeprint", showAll);
      showAll();
    };
  }, [path]);

  return null;
}
