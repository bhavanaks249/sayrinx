import type { Metadata } from "next";
import Link from "next/link";
import replyDesk from "@/assets/photos/reply-desk-SnV63oz7D0M.webp";
import replyDeskSmall from "@/assets/photos/small/reply-desk-SnV63oz7D0M.webp";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { Icon, type IconName } from "@/components/Icon";
import { Pattern } from "@/components/Pattern";
import { NotchCard } from "@/components/NotchCard";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about a plan, a setup, or accessibility? Our team replies within one working day.",
};

// Only link to pages that exist: there is no docs site or status page yet.
// One orange tile per row (handoff: orange marks the moment that matters most), here the access report.
const help: { title: string; body: string; href: string; icon: IconName; brand?: true }[] = [
  { title: "Common questions", body: "What Sayrinx learns from, how hand-off works, and more.", href: "/#faq", icon: "book" },
  { title: "Plans and billing", body: "Prices, trials, and what counts as a conversation.", href: "/pricing#billing", icon: "docs" },
  {
    title: "Report an access problem",
    body: "Something hard to use? Tell us in the form above. A person reads every report.",
    href: "#form-title",
    icon: "access",
    brand: true,
  },
];

export default function Contact() {
  return (
    <main className="stack">
      <Header current="/contact" />
      <section className="panel intro intro--split" aria-labelledby="contact-title">
        <div className="intro__split">
          <div id="content" tabIndex={-1}>
            <h1 id="contact-title" className="t-display-lg">
              Questions before <span className="tt-second">you start?</span>
            </h1>
            <p className="t-body-lg muted">
              Write to us below, or read the{" "}
              <Link href="/#faq" className="inline-link">
                common questions
              </Link>
              : most answers are already there.
            </p>
          </div>
          <PhotoPlaceholder photo={replyDesk} small={replyDeskSmall} focus="80% 40%" alt="Woman reading her laptop screen at a desk beside a window." className="intro__photo" />
        </div>
      </section>

      <section className="panel contact" aria-labelledby="talk-title">
        <Pattern kind="organic" className="contact__pattern" />
        <div className="contact__glass on-dark">
          <h2 id="talk-title" className="t-display-lg">
            Talk to a person
          </h2>
          <p>Questions about a plan, a setup, or accessibility? Our team replies within one working day.</p>
          <ul className="list-reset contact__facts t-body-sm">
            <li>
              <Icon name="clock" size={20} /> Replies within one working day
            </li>
            <li>
              <Icon name="chat" size={20} /> Or ask Sayrinx in the corner of this page
            </li>
          </ul>
        </div>
        <ContactForm />
      </section>

      <section aria-label="Other ways to get help" className="help-cards">
        {help.map((h) => (
          <NotchCard key={h.title} corner="br" href={h.href} label={h.title} className="card--dark on-dark">
            <span className={h.brand ? "icon-tile icon-tile--brand" : "icon-tile"}>
              <Icon name={h.icon} />
            </span>
            <div>
              <h2 className="t-h4">{h.title}</h2>
              <p className="t-body-sm muted">{h.body}</p>
            </div>
          </NotchCard>
        ))}
      </section>
    </main>
  );
}
