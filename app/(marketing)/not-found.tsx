import { Header } from "@/components/Header";
import { PillLink } from "@/components/Pill";

export default function NotFound() {
  return (
    <main className="stack">
      <Header current="" />
      <section className="panel intro" aria-labelledby="nf-title">
        <div className="intro__center" id="content" tabIndex={-1}>
          <h1 id="nf-title" className="t-display-lg">
            This page isn’t ready <span className="tt-second">yet</span>
          </h1>
          <p className="t-body-lg muted">We’re still building it. The home page has everything Sayrinx does.</p>
          <PillLink href="/">Back to home</PillLink>
        </div>
      </section>
    </main>
  );
}
