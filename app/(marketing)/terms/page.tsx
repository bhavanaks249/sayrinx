import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "The agreement between you and Sayrinx when you use the service.",
};

// Draft copy from Figma 131:2998. Text in square brackets is not decided yet.
const sections: LegalSection[] = [
  {
    id: "cover",
    title: "What these terms cover",
    body: <p>These terms apply when you create a Sayrinx account, install the chat assistant on your website, or use the dashboard. By creating an account you agree to them.</p>,
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <>
        <p>You are responsible for what happens in your account and for keeping your password safe. Tell us straight away if you think someone else has used it.</p>
        <ul className="legal__list">
          <li>You must be 18 or older.</li>
          <li>Give us accurate contact details.</li>
          <li>One person per login. Invite teammates instead of sharing.</li>
        </ul>
      </>
    ),
  },
  {
    id: "payment",
    title: "Plans, trials and payment",
    body: (
      <>
        <p>Every plan starts with a 14-day free trial. When the trial ends you choose a plan, or the assistant pauses. Paid plans are billed in advance each month.</p>
        <p>
          The{" "}
          <Link href="/refunds" className="inline-link">
            Refund policy
          </Link>{" "}
          says what happens if you cancel.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <>
        <p>Do not use Sayrinx to break the law, mislead your visitors or send spam.</p>
        <ul className="legal__list">
          <li>Tell visitors they are talking to an AI assistant.</li>
          <li>Do not upload content you have no right to use.</li>
          <li>Do not try to break or overload the service.</li>
        </ul>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your content and data",
    body: (
      <p>
        Your website content, documents and chat transcripts stay yours. You give us permission to process them so the assistant can answer your visitors. The{" "}
        <Link href="/privacy" className="inline-link">
          Privacy policy
        </Link>{" "}
        explains how.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and availability",
    body: <p>We work to keep Sayrinx running at all hours, but we cannot promise it will never be interrupted. If we change these terms in a way that affects you, we will email you at least 30 days before.</p>,
  },
  {
    id: "ending",
    title: "Ending the agreement",
    body: <p>You can cancel at any time in Settings, under Account. We may suspend an account that breaks these terms, and we will tell you why.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms? Write to [legal contact email] or use the{" "}
        <Link href="/contact" className="inline-link">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms and conditions"
      lead="The agreement between you and Sayrinx when you use the service."
      summary={[
        "You can try Sayrinx free for 14 days.",
        "Your content stays yours. We use it only to run your assistant.",
        "You can cancel at any time from your account.",
      ]}
      sections={sections}
    />
  );
}
