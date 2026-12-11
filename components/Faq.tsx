"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "./Icon";

export type FaqItem = { q: string; a: ReactNode };

/** FAQ as separate pill cards: a <button aria-expanded> inside an h3, one open at a time. Opening grows the
    answer's height with a fade, and the plus turns into a close mark (handoff "Disclosure"). */
export function Faq({ id, title, second, lead, items }: { id: string; title: string; second: string; lead: ReactNode; items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq" aria-labelledby={id}>
      <div className="faq__intro">
        <h2 id={id} className="t-h1">
          {title} <span className="tt-second">{second}</span>
        </h2>
        <p className="muted">{lead}</p>
      </div>
      <ul className="faq__list list-reset">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.q} className="faq__item" data-open={isOpen || undefined}>
              <h3 className="t-label-lg">
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {item.q}
                  <span className="faq__disc" aria-hidden="true">
                    <Icon name="plus" />
                  </span>
                </button>
              </h3>
              {/* Always rendered so it can open with height and fade; inert while closed keeps it out of the tab
                  order and away from screen readers, as hidden did. */}
              <div id={`${id}-a${i}`} className="faq__answer t-body-sm" inert={!isOpen}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
