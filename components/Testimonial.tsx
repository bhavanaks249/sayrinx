"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

type Quote = { text: string; name: string; role: string };

// Not on any page: add it back to the home and pricing pages once these are real quotes (word for word, with permission).
const quotes: Quote[] = Array.from({ length: 5 }, (_, i) => ({
  text: "Replace with a real customer quote, word for word, with their permission. Two or three lines at most.",
  name: `Customer name ${i + 1}`,
  role: "Role, Company",
}));

const pad = (n: number) => String(n).padStart(2, "0");

/** Dark testimonial panel with carousel controls and the feather band as pagination. */
export function Testimonial() {
  const [i, setI] = useState(0);
  const q = quotes[i];
  const go = (n: number) => setI((n + quotes.length) % quotes.length);

  return (
    <section className="panel panel--dark on-dark testimonial" aria-roledescription="carousel" aria-label="What customers say">
      <div className="testimonial__body">
        <span className="testimonial__mark" aria-hidden="true">
          “
        </span>
        <figure key={i} className="testimonial__slide" aria-live="polite">
          <blockquote className="t-h3">
            <p>{q.text}</p>
          </blockquote>
          <figcaption>
            <cite className="t-label-lg">{q.name}</cite>
            <span className="t-caption muted">{q.role}</span>
          </figcaption>
        </figure>
        <div className="carousel">
          <p className="carousel__count t-h4" aria-hidden="true">
            {pad(i + 1)} / {pad(quotes.length)}
          </p>
          <ul className="pager list-reset">
            {quotes.map((_, n) => (
              <li key={n}>
                <button
                  type="button"
                  className="pager__seg"
                  data-dist={Math.min(Math.abs(n - i), 3)}
                  aria-current={n === i ? "true" : undefined}
                  onClick={() => go(n)}
                >
                  <span className="visually-hidden">
                    Testimonial {n + 1} of {quotes.length}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="icon-btn icon-btn--outline" onClick={() => go(i - 1)}>
            <Icon name="arrow-left" />
            <span className="visually-hidden">Previous testimonial</span>
          </button>
          <button type="button" className="icon-btn icon-btn--brand" onClick={() => go(i + 1)}>
            <Icon name="arrow-right" />
            <span className="visually-hidden">Next testimonial</span>
          </button>
        </div>
      </div>
      <PhotoPlaceholder tone="dark" brief="Customer photo" className="testimonial__photo" />
    </section>
  );
}
