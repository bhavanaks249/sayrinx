import Link from "next/link";
import { Logo } from "./Logo";
import { FeatherBand } from "./Pattern";
import { PillLink } from "./Pill";

// Only pages and sections that exist. Security and Careers come back when those pages are built.
const columns = [
  {
    title: "Product",
    links: [
      ["How it works", "/#how-it-works"],
      ["Getting started", "/#get-started"],
      ["Pricing", "/pricing"],
      ["Behind the Voice", "/behind-the-voice"],
    ],
  },
  {
    title: "Help",
    links: [
      ["Common questions", "/#faq"],
      ["Plans and billing", "/pricing#billing"],
      ["Contact us", "/contact"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Start free trial", "/signup"],
      ["Log in", "/login"],
      ["Reset password", "/reset-password"],
    ],
  },
];

// No "Cookie settings": the site sets no cookies (theme and motion live in localStorage). Privacy policy section 7 says so.
const legal = [
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Refunds", "/refunds"],
  ["Accessibility", "/accessibility"],
];

export function Footer() {
  return (
    <footer className="panel panel--dark on-dark footer">
      <FeatherBand className="footer__band" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link href="/" className="footer__logo">
              <Logo height={32} />
              <span className="visually-hidden">Sayrinx home</span>
            </Link>
            <p className="t-body-lg muted">Answers for every visitor, any hour of the day.</p>
            <PillLink href="/signup" size="md">
              Start free trial
            </PillLink>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-labelledby={`footer-${col.title}`} className="footer__col">
              <h2 id={`footer-${col.title}`} className="t-label-md muted">
                {col.title}
              </h2>
              <ul className="list-reset">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="footer__link">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer__legal t-caption">
          <p className="muted">© 2026 Sayrinx</p>
          <ul className="list-reset">
            {legal.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="footer__link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer__wordmark" aria-hidden="true">
        Sayrinx
      </p>
    </footer>
  );
}
