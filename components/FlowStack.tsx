"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** The list of flow cards. CSS stacks them; this only tells it each card's height, so a card taller than the
    screen scrolls to its end before the next one slides over it. Without it the cards are a plain list. */
export function FlowStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ro = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const card = target as HTMLElement;
        card.style.setProperty("--card-h", `${card.offsetHeight}px`);
      }
    });
    for (const card of ref.current!.children) ro.observe(card);
    return () => ro.disconnect();
  }, []);

  return (
    <ol ref={ref} className="flow list-reset">
      {children}
    </ol>
  );
}
