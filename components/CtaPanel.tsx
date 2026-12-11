import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { Pattern } from "./Pattern";
import { PillLink } from "./Pill";

/** Closing call to action: edge tab, display headline with the actions beside it, then the pattern full-bleed below. */
export function CtaPanel({
  pattern,
  body = "Set up in an afternoon. Free for 14 days, no card needed.",
  title = (
    <>
      Give every visitor <span className="accent">an answer.</span>
    </>
  ),
}: {
  pattern: "ember" | "modular" | "lenticular";
  /** The headline; the part in `.accent` is the orange second line. */
  title?: ReactNode;
  body?: string;
}) {
  return (
    <section className="panel panel--dark on-dark cta" aria-labelledby="cta-title">
      <p className="tab tab--top">
        Ready when you are <Icon name="chevron-down" />
      </p>
      <div className="cta__copy">
        <div className="cta__text">
          <h2 id="cta-title" className="t-display-xl">
            {title}
          </h2>
          <p className="muted">{body}</p>
        </div>
        <div className="actions">
          <PillLink href="/signup" variant="inverse">
            Start free trial
          </PillLink>
          <Link href="/contact" className="text-link">
            Talk to us
          </Link>
        </div>
      </div>
      <div className="cta__art">
        <Pattern kind={pattern} />
      </div>
    </section>
  );
}
