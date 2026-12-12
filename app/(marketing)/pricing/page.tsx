import type { Metadata } from "next";
import { CtaPanel } from "@/components/CtaPanel";
import { Faq } from "@/components/Faq";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { PillLink } from "@/components/Pill";
import { PricingCards } from "@/components/PricingCards";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple pricing that grows with you. Start free for 14 days, no card needed.",
};

type Cell = string | boolean;
// Plan contents are placeholders until pricing is confirmed.
const rows: [string, Cell, Cell][] = [
  ["Conversations a month", "500", "Unlimited"],
  ["Websites", "1", "5"],
  ["Learns from your website", true, true],
  ["Learns from docs and FAQs", false, true],
  ["Email hand-off", true, true],
  ["Team inbox hand-off", false, true],
  ["Priority support", false, true],
];

function Value({ v }: { v: Cell }) {
  if (typeof v === "string") return <strong>{v}</strong>;
  return v ? (
    <span className="cmp-yes">
      <span className="check-chip check-chip--sm" aria-hidden="true">
        <Icon name="check" />
      </span>
      Included
    </span>
  ) : (
    <span className="cmp-no">
      <Icon name="minus" size={16} /> Not included
    </span>
  );
}

// Answers after the first are draft copy; confirm before launch.
const faqs = [
  { q: "Can I change plans later?", a: "Yes. Move up or down a plan whenever you like; the change shows on your next invoice." },
  { q: "What counts as a conversation?", a: "One visitor's chat with Sayrinx, however many messages it takes. A new chat from the same visitor on another day counts again." },
  { q: "Do you offer discounts for charities?", a: "Yes. Write to our team with details of your charity and we will set it up." },
  { q: "What happens when my trial ends?", a: "Sayrinx pauses until you choose a plan. Nothing is charged automatically, and your settings and sources are kept." },
];

export default function Pricing() {
  return (
    <main className="stack">
      <Header current="/pricing" />
      <section className="panel intro" aria-labelledby="pricing-title">
        <div className="intro__center" id="content" tabIndex={-1}>
          <h1 id="pricing-title" className="t-display-lg">
            Simple pricing <span className="tt-second">that grows with you</span>
          </h1>
          <p className="t-body-lg muted">Start free for 14 days. No card needed, and you can change or cancel any time.</p>
        </div>
      </section>

      <section aria-labelledby="plans-title">
        <h2 id="plans-title" className="visually-hidden">
          Plans
        </h2>
        <PricingCards />
      </section>

      <section className="panel panel--dense custom-plan" aria-labelledby="custom-title">
        <div>
          <h2 id="custom-title" className="t-h5">
            Need more than Growth?
          </h2>
          <p className="t-body-sm muted">Custom plans for large teams, several brands or extra security reviews.</p>
        </div>
        <PillLink href="/contact" variant="secondary" size="md">
          Talk to us
        </PillLink>
      </section>

      <section className="panel compare" aria-labelledby="compare-title">
        <div className="container">
          <h2 id="compare-title" className="t-h3">
            Compare plans
          </h2>
          <table className="cmp">
            <thead>
              <tr>
                <td />
                <th scope="col">Starter</th>
                <th scope="col">Growth</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([feature, a, b]) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  <td data-label="Starter">
                    <Value v={a} />
                  </td>
                  <td data-label="Growth">
                    <Value v={b} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="t-caption compare__note">Prices and plan contents are placeholders until pricing is confirmed.</p>
        </div>
      </section>

      <Faq
        id="billing"
        title="Billing"
        second="questions"
        lead={
          <>
            Anything else about plans or invoices?{" "}
            <Link href="/contact" className="inline-link">
              Write to our team
            </Link>{" "}
            and a person will reply.
          </>
        }
        items={faqs}
      />

      <CtaPanel pattern="modular" />
    </main>
  );
}
