import type { Metadata } from "next";
import accessLaptop from "@/assets/photos/access-laptop-axYZum3rdMY.webp";
import accessLaptopSmall from "@/assets/photos/small/access-laptop-axYZum3rdMY.webp";
import counterChat from "@/assets/photos/counter-chat-yzBq962g-ng.webp";
import counterChatSmall from "@/assets/photos/small/counter-chat-yzBq962g-ng.webp";
import { CtaPanel } from "@/components/CtaPanel";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { NotchCard } from "@/components/NotchCard";
import { FeatherBand, Pattern } from "@/components/Pattern";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { PillLink } from "@/components/Pill";
import { HandoffSnippet, HonestSnippet, SourcesSnippet } from "@/components/Snippets";

export const metadata: Metadata = {
  title: "Behind the Voice",
  description: "Sayrinx joins say and syrinx, the part of a bird that sings. Meet the lyrebird behind our name and logo, and the promises it inspires.",
};

// Figma: Pages › "Behind the Voice" (177:5588 desktop, 178:5851 tablet, 178:6334 mobile).
// Copy rule for this page: plain, warm words that say what Sayrinx does, never what it avoids. The story is the lyrebird
// learning from its home, as Sayrinx learns from your business.
const lessons = [
  { title: "It listens first", body: "The lyrebird learns before it sings. Sayrinx reads your content before it answers a single question." },
  { title: "It speaks in your voice", body: "Every forest has its own sound, and every business has its own way of talking. Sayrinx uses yours." },
  { title: "It keeps learning", body: "The lyrebird keeps adding new sounds. Sayrinx keeps up as your site and documents change." },
];

// Each card shows its promise happening (components/Snippets.tsx), like the feature cards on the home page.
const promises = [
  { art: <SourcesSnippet />, title: "Answers in your words", body: "Every answer comes from your own site, documents and FAQs." },
  { art: <HandoffSnippet />, title: "A person is always in reach", body: "When a question needs a person, Sayrinx passes the whole conversation to your team." },
  { art: <HonestSnippet />, title: "Honest about what it knows", body: "When Sayrinx is unsure, it says so and brings in a person." },
];

const access = ["Strong text contrast on every colour pair", "Buttons and links at least 44px tall", "Clear focus rings for keyboard users"];

export default function BehindTheVoice() {
  return (
    <main className="stack">
      <Header current="/behind-the-voice" />

      <section className="panel intro intro--voice" aria-labelledby="voice-title">
        <div className="intro__center" id="content" tabIndex={-1}>
          <h1 id="voice-title" className="t-display-xl">
            Named after <span className="tt-second">the voice of a bird</span>
          </h1>
          <p className="t-body-lg muted">
            Sayrinx joins two words: say, and syrinx, the part of a bird that sings. Meet the bird behind our name, and the promises it inspires.
          </p>
        </div>
        <div className="voice__photo">
          <PhotoPlaceholder
            photo={counterChat}
            small={counterChatSmall}
            sizes="100vw"
            focus="20% 49%"
            alt="Café worker facing a customer across the counter."
          />
          <p className="voice__caption">
            <strong className="t-h5">say + syrinx</strong>
            <span className="t-body-sm muted">A syrinx is how a bird sings.</span>
          </p>
        </div>
      </section>

      <section aria-labelledby="name-title">
        <header className="section-head">
          <h2 id="name-title" className="t-display-lg">
            Two words, one name
          </h2>
          <p className="t-body-lg muted">A name that says what Sayrinx does: it speaks for your business, clearly and kindly.</p>
        </header>
        {/* A sum read left to right; the operators are spoken as words for screen readers. */}
        <div className="words">
          <dl className="word card card--light">
            <dt className="word__term t-display-lg">say</dt>
            <dd className="t-body-sm muted">verb</dd>
            <dd className="word__def">
              <span className="t-label-lg">To speak plainly</span>
              <span className="muted">Everyday words, the way you would say them.</span>
            </dd>
          </dl>
          <span className="word__op t-h1" aria-hidden="true">+</span>
          <span className="visually-hidden">plus</span>
          <dl className="word card card--light">
            <dt className="word__term t-display-lg">
              <span className="word__dim">sy</span>rinx
            </dt>
            <dd className="t-body-sm muted">noun</dd>
            <dd className="word__def">
              <span className="t-label-lg">A bird’s voice box</span>
              <span className="muted">The part of a bird that makes its song. Some birds sing two notes at once.</span>
            </dd>
          </dl>
          <span className="word__op t-h1" aria-hidden="true">=</span>
          <span className="visually-hidden">makes</span>
          <dl className="word card card--dark on-dark">
            <dt className="word__term t-display-lg">
              <span className="accent">Say</span>rinx
            </dt>
            <dd className="t-body-sm muted">proper noun</dd>
            <dd className="word__def">
              <span className="t-label-lg">A voice for your business</span>
              <span className="muted">It learns what you know and shares it with every visitor.</span>
            </dd>
          </dl>
        </div>
      </section>

      <section className="panel panel--dark on-dark lyre" aria-labelledby="lyre-title">
        <div className="lyre__copy">
          <div className="lyre__text">
            <h2 id="lyre-title" className="t-h2">
              A voice that learns where it lives
            </h2>
            <p className="muted">
              The superb lyrebird learns the sounds of its forest and makes them its own. Sayrinx does the same with your business: it learns from your
              site, documents and FAQs, then answers in your words and your tone.
            </p>
          </div>
          <div className="lyre__logo">
            <Logo mark height={64} />
            <div>
              <h3 className="t-h5">Our logo is a lyrebird</h3>
              <p className="muted">The mark is drawn from the bird, and its feather curves follow the golden ratio.</p>
            </div>
          </div>
          <ol className="lessons list-reset">
            {lessons.map((l, i) => (
              <li key={l.title}>
                <span className="lessons__n t-h3 accent" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="t-h5">{l.title}</h3>
                  <p className="muted">{l.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lyre__art">
          <Pattern kind="lenticular" />
          <p className="glass">
            <strong className="t-h5">Drawn from the tail</strong>
            <span className="t-body-sm">Our logo, the feather band and every pattern here come from its feathers.</span>
          </p>
        </div>
      </section>

      <section aria-labelledby="promises-title">
        <header className="section-head">
          <h2 id="promises-title" className="t-display-lg">
            What the name holds us to
          </h2>
          <p className="t-body-lg muted">Three promises we keep in every answer.</p>
        </header>
        {/* One dark card per row (handoff): the promise about people, with its notch linking to how hand-off works. */}
        <ul className="promises list-reset">
          {promises.map((p, i) =>
            i === 1 ? (
              <li key={p.title}>
                <NotchCard corner="br" href="/#how-it-works" label={p.title} className="card--dark on-dark">
                  {p.art}
                  <div>
                    <h3 className="t-h4">{p.title}</h3>
                    <p className="t-body-sm muted">{p.body}</p>
                  </div>
                </NotchCard>
              </li>
            ) : (
              <li key={p.title} className="card card--light">
                {p.art}
                <div>
                  <h3 className="t-h4">{p.title}</h3>
                  <p className="t-body-sm muted">{p.body}</p>
                </div>
              </li>
            ),
          )}
        </ul>
      </section>

      <section className="panel story" aria-labelledby="access-title">
        <PhotoPlaceholder photo={accessLaptop} small={accessLaptopSmall} focus="6% 10%" alt="Older man in glasses working on a laptop at a desk by the window." className="story__photo" />
        <div className="story__copy">
          <h2 id="access-title" className="t-h2">
            Built so everyone can be heard
          </h2>
          <p className="muted">A voice helps most when everyone can use it, so we design for access from the very start.</p>
          <ul className="checklist list-reset">
            {access.map((t) => (
              <li key={t}>
                <span className="check-chip" aria-hidden="true">
                  <Icon name="check" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <PillLink href="/accessibility" variant="outline">
            Accessibility statement
          </PillLink>
        </div>
        <FeatherBand className="story__band" />
      </section>

      <CtaPanel
        pattern="lenticular"
        body="Go live in minutes and try it free for 14 days."
        title={
          <>
            Give your site <br />
            <span className="accent">a voice.</span>
          </>
        }
      />
    </main>
  );
}
