import { Icon } from "./Icon";
import { PillLink } from "./Pill";

// Prices and plan contents are placeholders until pricing is confirmed.
const plans = [
  {
    name: "Starter",
    blurb: "For a single site getting started",
    price: "$19",
    features: ["500 conversations a month", "Train on your website", "Email hand-off"],
  },
  {
    name: "Growth",
    blurb: "For teams answering hundreds of chats a week",
    price: "$49",
    popular: true,
    features: ["Unlimited conversations", "Hand-off to your team inbox", "Train on docs, site and FAQs", "Priority support"],
  },
];

export function PricingCards() {
  return (
    <div className="pricing-row">
      {plans.map((p) => (
        <article
          key={p.name}
          className={`panel panel--dense price-card ${p.popular ? "panel--dark on-dark" : ""}`}
          aria-labelledby={`plan-${p.name}`}
        >
          <div className="price-card__head">
            <div>
              <h3 id={`plan-${p.name}`} className="t-h5">
                {p.name}
                {p.popular && <span className="price-card__popular t-label-md"> Most popular</span>}
              </h3>
              <p className="t-caption muted">{p.blurb}</p>
            </div>
            <PillLink href="/signup" size="md" variant={p.popular ? "primary" : "secondary"}>
              Start free trial
            </PillLink>
          </div>
          <p className="price-card__price">
            <span className="t-display-xl">{p.price}</span> <span className="t-body-sm muted">per month</span>
          </p>
          <h4 className="t-label-md price-card__inc">What&apos;s included</h4>
          <ul className="checklist list-reset">
            {p.features.map((f) => (
              <li key={f}>
                <span className="check-chip" aria-hidden="true">
                  <Icon name="check" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
