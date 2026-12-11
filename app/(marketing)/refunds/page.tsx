import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund policy",
  description: "When you can get your money back from Sayrinx, and how to ask.",
};

// Draft copy from Figma 131:3868. Text in square brackets is not decided yet.
const sections: LegalSection[] = [
  {
    id: "trial",
    title: "Free trial",
    body: <p>You do not need a card to start. Nothing is charged until you choose a plan.</p>,
  },
  {
    id: "monthly",
    title: "Monthly plans",
    body: <p>You can cancel at any time. Your plan stays active until the end of the billing month, and you are not charged again. We do not refund part of a month.</p>,
  },
  {
    id: "annual",
    title: "Annual plans",
    body: (
      <>
        <p>If you cancel within [30] days of paying for a year, we refund the full amount. After that, the plan runs to the end of the year.</p>
        <p>[Confirm once annual pricing is set.]</p>
      </>
    ),
  },
  {
    id: "mistake",
    title: "Charged by mistake",
    body: <p>If you were charged twice, or charged after you cancelled, tell us and we will refund the charge in full.</p>,
  },
  {
    id: "ask",
    title: "How to ask",
    body: (
      <>
        <p>It takes one message.</p>
        <ul className="legal__list">
          <li>Write to [billing email] from your account email.</li>
          <li>Tell us the date and the amount of the charge.</li>
          <li>A person replies within one working day.</li>
        </ul>
      </>
    ),
  },
  {
    id: "timing",
    title: "How long it takes",
    body: <p>Refunds go back to the card you paid with. Your bank may take 5 to 10 working days to show it.</p>,
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about a charge? Write to [billing email] or use the{" "}
        <Link href="/contact" className="inline-link">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function Refunds() {
  return (
    <LegalPage
      path="/refunds"
      title="Refund policy"
      lead="When you can get your money back, and how to ask."
      summary={[
        "The 14-day trial is free, so there is nothing to refund.",
        "Cancel a monthly plan at any time. It runs to the end of the month you paid for.",
        "Charged by mistake? Tell us and we refund it in full.",
      ]}
      sections={sections}
    />
  );
}
