import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How Sayrinx works for everyone, what we have not checked yet, and how to report a problem.",
};

// Not drawn in Figma; built on the legal template. Claims stay within what this site does today and what
// design/accessibility-audit.md says is still untested. Don't claim conformance until that testing is done.
const sections: LegalSection[] = [
  {
    id: "aim",
    title: "Our aim",
    body: <p>We want everyone to be able to use Sayrinx: this website, the chat assistant your visitors see, and the dashboard. We are working towards the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>,
  },
  {
    id: "today",
    title: "What works today",
    body: (
      <ul className="legal__list">
        <li>Links, buttons and form fields work with a keyboard, and show a clear outline when they have focus.</li>
        <li>Text and controls are checked against the WCAG contrast ratios.</li>
        <li>The buttons at the bottom left of every page switch between light and dark, and pause animations. On phones and tablets they are in the menu, or at the bottom of the log-in pages.</li>
        <li>Nothing moves on its own if your device asks for reduced motion, and the moving strip on the home page has a Pause button.</li>
        <li>Forms list every problem at the top and say how to fix it next to the field.</li>
      </ul>
    ),
  },
  {
    id: "not-yet",
    title: "What we have not checked yet",
    body: <p>We have reviewed the design, but we have not yet tested this site with screen readers such as VoiceOver and NVDA, or at 200% zoom. Until we have, some parts may be harder to use than they should be.</p>,
  },
  {
    id: "report",
    title: "Report a problem",
    body: (
      <p>
        If something is hard to use, tell us on the{" "}
        <Link href="/contact" className="inline-link">
          contact page
        </Link>
        . A person reads every report and replies within one working day.
      </p>
    ),
  },
];

export default function Accessibility() {
  return (
    <LegalPage
      path="/accessibility"
      title="Accessibility"
      lead="How Sayrinx works for everyone, and what to do if it doesn’t work for you."
      summary={[
        "We are working towards WCAG 2.2 at level AA.",
        "The site works with a keyboard, and you can pause animations.",
        "Found a problem? Tell us and a person will reply within one working day.",
      ]}
      sections={sections}
    />
  );
}
