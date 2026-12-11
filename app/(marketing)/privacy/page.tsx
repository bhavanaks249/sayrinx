import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Sayrinx collects, why we collect it, and the choices you have.",
};

// Draft copy from Figma 131:3433. Text in square brackets is not decided yet.
// Cookies: this site sets none (theme and motion live in localStorage), so there is no cookie banner or settings page.
const sections: LegalSection[] = [
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>We collect four kinds of information.</p>
        <ul className="legal__list">
          <li>Account details: your name, work email and company website.</li>
          <li>Content you add: the pages, documents and FAQs the assistant learns from.</li>
          <li>Chat transcripts between your visitors and the assistant.</li>
          <li>Usage data: how the dashboard and the widget are used.</li>
        </ul>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: <p>We use this information to answer your visitors, show you what they asked, keep the service secure and send you service messages. We send product updates only if you ask for them.</p>,
  },
  {
    id: "transcripts",
    title: "Chat transcripts",
    body: <p>Transcripts belong to you. You choose how long they are kept in Settings, under Account. Visitors are told they are talking to an AI assistant, and they can ask for a person.</p>,
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We share data only with the service providers that help us run Sayrinx, such as hosting and email. They may use it only on our instructions.</p>
        <p>[List of providers to be added.]</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: <p>We keep account data while your account is open. When you delete your workspace, we delete its content and transcripts within [30] days.</p>,
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <p>
        You can ask to see, correct, export or delete your personal data.{" "}
        <Link href="/contact" className="inline-link">
          Write to us
        </Link>{" "}
        and a person will reply within one working day.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: <p>The chat widget uses one cookie to remember a conversation. This website sets no analytics or advertising cookies. It remembers your theme and motion choices in your browser, and that choice never leaves your device.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>[Privacy contact email]</p>
        <p>[Postal address]</p>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <LegalPage
      path="/privacy"
      title="Privacy policy"
      lead="What we collect, why we collect it, and the choices you have."
      summary={["We collect only what we need to run your assistant.", "We never sell personal data.", "You can export or delete your data at any time."]}
      sections={sections}
    />
  );
}
