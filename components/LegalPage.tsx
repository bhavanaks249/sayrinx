import type { ReactNode } from "react";
import { Header } from "./Header";
import { Icon } from "./Icon";
import { LegalToc } from "./LegalToc";
import { FeatherBand } from "./Pattern";
import { PillLink } from "./Pill";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Terms, Privacy, Refunds and Accessibility (Figma 131:2998, 131:3433, 131:3868). The feather band is the only
    decoration: no photo or pattern. Each page opens with "In short", then numbered sections. */
export function LegalPage({
  path,
  title,
  lead,
  summary,
  sections,
}: {
  path: string;
  title: string;
  lead: string;
  summary: string[];
  sections: LegalSection[];
}) {
  return (
    <main className="stack">
      <Header current={path} />
      <section className="panel intro intro--legal" aria-labelledby="legal-title">
        <div className="intro__center" id="content" tabIndex={-1}>
          <h1 id="legal-title" className="t-display-lg">
            {title}
          </h1>
          <p className="t-body-lg muted">{lead}</p>
          <p className="t-caption muted">
            Last updated <time dateTime="2026-12-11">11 December 2026</time>
          </p>
        </div>
        <FeatherBand className="intro__band" />
      </section>

      <div className="panel legal">
        <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />
        <article className="legal__body" aria-labelledby="legal-title">
          {/* handoff "Placeholder/Draft copy": remove once a lawyer has reviewed the text. */}
          <p className="legal__draft t-label-md">
            <Icon name="info" size={16} /> Draft copy: needs legal review
          </p>
          <section className="legal__short" aria-labelledby="short-title">
            <h2 id="short-title" className="t-h5">
              In short
            </h2>
            <ul className="legal__list">
              {summary.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="t-caption muted">This summary is here to help. The full text below is what counts.</p>
          </section>
          {sections.map((s, n) => (
            <section key={s.id} id={s.id} className="legal__section" aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="t-h4">
                {n + 1}. {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>

      <section className="panel panel--dense custom-plan" aria-labelledby="questions-title">
        <div>
          <h2 id="questions-title" className="t-h5">
            Questions about this page?
          </h2>
          <p className="t-body-sm muted">Write to us and a person will reply within one working day.</p>
        </div>
        <PillLink href="/contact" variant="secondary" size="md">
          Talk to us
        </PillLink>
      </section>
    </main>
  );
}
