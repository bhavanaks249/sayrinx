"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

type Item = { id: string; title: string };

/** "On this page": a sticky list beside the text on desktop, a disclosure above it on tablet and mobile.
    Only one is displayed at a time, so only one nav landmark is ever exposed. */
export function LegalToc({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState<string | undefined>(items[0]?.id);

  // The current section is the first one still showing below the sticky header (scroll-padding-top, 96),
  // so a jump to a short section near the end highlights that section. Past the text, the last one.
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => setCurrent((els.find((e) => e.getBoundingClientRect().bottom > 120) ?? els.at(-1))?.id);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  const list = (
    <ol className="list-reset toc__list">
      {items.map((i, n) => (
        <li key={i.id}>
          <a href={`#${i.id}`} className="toc__link t-body-sm" aria-current={i.id === current ? "true" : undefined}>
            {n + 1}. {i.title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav aria-labelledby="toc-title" className="toc toc--side">
        <h2 id="toc-title" className="t-caption muted toc__title">
          On this page
        </h2>
        {list}
      </nav>
      <details className="toc toc--fold">
        <summary className="t-label-md">
          On this page
          <span className="faq__disc" aria-hidden="true">
            <Icon name="plus" />
          </span>
        </summary>
        <nav aria-label="On this page">{list}</nav>
      </details>
    </>
  );
}
