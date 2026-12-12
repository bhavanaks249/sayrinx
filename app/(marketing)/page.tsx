import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import heroPhone from "@/assets/photos/hero-phone-eL4xIEuHzzk.webp";
import heroPhoneSmall from "@/assets/photos/small/hero-phone-eL4xIEuHzzk.webp";
import teamScreen from "@/assets/photos/team-screen-Y32qbykD69g.webp";
import teamScreenSmall from "@/assets/photos/small/team-screen-Y32qbykD69g.webp";
import supportTeam from "@/assets/photos/support-team-YDWdxElP3XI.webp";
import supportTeamSmall from "@/assets/photos/small/support-team-YDWdxElP3XI.webp";
import whoEducation from "@/assets/photos/who-education-ukDFRP2RNA0.webp";
import whoEducationSmall from "@/assets/photos/small/who-education-ukDFRP2RNA0.webp";
import whoHotels from "@/assets/photos/who-hotels-yIcm3DWRz-c.webp";
import whoHotelsSmall from "@/assets/photos/small/who-hotels-yIcm3DWRz-c.webp";
import whoInsurance from "@/assets/photos/who-insurance-K0c8ko3e6AA.webp";
import whoInsuranceSmall from "@/assets/photos/small/who-insurance-K0c8ko3e6AA.webp";
import whoShops from "@/assets/photos/who-shops-k63Or81F8-M.webp";
import whoShopsSmall from "@/assets/photos/small/who-shops-k63Or81F8-M.webp";
import whoSoftware from "@/assets/photos/who-software-tdz9pb_ScG8.webp";
import whoSoftwareSmall from "@/assets/photos/small/who-software-tdz9pb_ScG8.webp";
import whoTrades from "@/assets/photos/who-trades--0-kl1BjvFc.webp";
import whoTradesSmall from "@/assets/photos/small/who-trades--0-kl1BjvFc.webp";
import whoHospitals from "@/assets/photos/who-hospitals-i8dHi584lFs.webp";
import whoHospitalsSmall from "@/assets/photos/small/who-hospitals-i8dHi584lFs.webp";
import knowledgeSources from "@/assets/screens/knowledge-sources.png";
import overview from "@/assets/screens/overview.png";
import overviewMobile from "@/assets/screens/overview-mobile.png";
import { AgentStar, AgentTile } from "@/components/AgentMark";
import { Hotspot } from "@/components/Hotspot";
import { ProductFlow } from "@/components/ProductFlow";
import { ChatSnippet, ConfidenceMeter, DayDial } from "@/components/Snippets";
import { ScreenFrame } from "@/components/ScreenFrame";
import { CtaPanel } from "@/components/CtaPanel";
import { Faq } from "@/components/Faq";
import { Header } from "@/components/Header";
import { Icon, type IconName } from "@/components/Icon";
import { NotchCard } from "@/components/NotchCard";
import { Marquee } from "@/components/Marquee";
import { FeatherBand, Pattern } from "@/components/Pattern";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { PillLink } from "@/components/Pill";
import { PricingCards } from "@/components/PricingCards";

const steps = [
  { title: "Add your site", body: "Paste your site address or upload a document. Sayrinx reads it for you.", icon: "globe" as const },
  { title: "Paste one line of code", body: "Add it to your site and Sayrinx starts answering straight away.", icon: "pen" as const },
  { title: "Fine-tune any time", body: "Check its answers and add more sources whenever you like.", icon: "settings" as const },
];

const facts: { icon: IconName; title: string; body: string }[] = [
  { icon: "chat", title: "Answers the everyday", body: "Prices, accounts, opening hours and policies." },
  { icon: "shield", title: "Never guesses", body: "If your content doesn’t say, it brings in your team." },
  { icon: "pen", title: "One line to install", body: "Paste it into your site. No developer needed." },
];

// Add or remove cards freely: the grid below adapts. Keep the card with an upright photo first, since the first goes tall.
const audiences: { photo: StaticImageData; small: StaticImageData; focus: string; alt: string; who: string; includes: string; asks: string }[] = [
  { photo: whoSoftware, small: whoSoftwareSmall, focus: "78% 30%", alt: "Colleague leaning in to help a developer at his laptop, with a planning board behind them.", who: "Software and IT", includes: "Learning systems, internship platforms and IT support", asks: "How do I reset my password?" },
  { photo: whoEducation, small: whoEducationSmall, focus: "30% 50%", alt: "Tutor helping a student with her work on a laptop.", who: "Schools and colleges", includes: "Schools, universities and training centres", asks: "When does the new term start?" },
  { photo: whoInsurance, small: whoInsuranceSmall, focus: "62% 50%", alt: "Adviser showing a client something on a tablet at a meeting table.", who: "Insurance companies", includes: "Insurers and brokers", asks: "How do I make a claim?" },
  { photo: whoHospitals, small: whoHospitalsSmall, focus: "8% 20%", alt: "Two hospital staff checking something together on a tablet.", who: "Hospitals and clinics", includes: "Hospitals, clinics and dentists", asks: "What are the visiting hours?" },
  { photo: whoShops, small: whoShopsSmall, focus: "50% 50%", alt: "Online seller checking her phone beside parcels ready to post.", who: "Shops and online stores", includes: "High street, online or both", asks: "Do you ship to Ireland?" },
  { photo: whoTrades, small: whoTradesSmall, focus: "38% 50%", alt: "Electrician in a hard hat working on a meter.", who: "Local trades and services", includes: "Electricians, plumbers and salons", asks: "Do you cover my area?" },
  { photo: whoHotels, small: whoHotelsSmall, focus: "56% 50%", alt: "Guest checking in at a hotel reception desk.", who: "Hotels and travel", includes: "Hotels, venues and tour operators", asks: "What time is check-in?" },
];
// Desktop grid with no gaps for any count from 5: 4 columns when 4 (or 4 plus one tall card) divides evenly, otherwise 3.
// 5: 3 columns, 1 tall. 6: 3 + 3. 7: 4 columns, 1 tall. 8: 4 + 4. 9: 3 + 3 + 3. 10: 3 columns, 2 tall.
const whoCols = audiences.length % 4 === 0 || audiences.length % 4 === 3 ? 4 : 3;
const whoTall = (whoCols - (audiences.length % whoCols)) % whoCols;

const dashNotes = [
  { x: 48, y: 24, side: "right" as const, title: "Answered by Sayrinx", body: "The share of today’s conversations Sayrinx finished on its own." },
  { x: 47, y: 57, side: "right" as const, title: "Waiting for a person", body: "Chats Sayrinx handed to your team show up first, with how long they’ve waited." },
  { x: 96, y: 82, side: "left" as const, title: "Confidence to answer", body: "Set how sure Sayrinx must be. Below this, it offers a person instead of guessing." },
];

const pipeline: { icon: IconName; verb: string; tech: string; title: string; body: string }[] = [
  { icon: "docs", verb: "Read", tech: "Indexing", title: "Reads your sources", body: "Your pages, PDFs and FAQs are split into passages and kept in a searchable library that refreshes when they change." },
  { icon: "search", verb: "Find", tech: "Retrieval", title: "Finds the right passage", body: "Each question is matched by meaning, not only keywords, to the passages most likely to answer it." },
  { icon: "pen", verb: "Write", tech: "Grounded generation", title: "Writes a short answer", body: "A large language model writes the reply from those passages only, in your tone, and links the source." },
  { icon: "settings", verb: "Check", tech: "Confidence check", title: "Checks before it sends", body: "Sayrinx scores how sure it is. Below the level you set, it hands off instead of guessing." },
];

const guardrails: { icon: IconName; title: string; body: string }[] = [
  { icon: "shield", title: "Only your content", body: "Answers come from the sources you add, nothing else." },
  { icon: "link", title: "A source on every answer", body: "Visitors and your team can see where each answer came from." },
  { icon: "settings", title: "Your confidence level", body: "You decide how sure Sayrinx must be before it answers." },
  { icon: "chat", title: "Always says it’s an AI", body: "The chat tells visitors Sayrinx is an AI assistant and can make mistakes." },
  { icon: "docs", title: "Your data, your rules", body: "Choose how long transcripts are kept, and export or delete them any time." },
];

// Answers after the first are draft copy written from the rest of the page; confirm before launch.
const faqs = [
  { q: "Can Sayrinx hand a chat over to my team?", a: "Yes. When a question needs a person, Sayrinx passes the full conversation to your team in the Sayrinx inbox and tells the visitor someone will reply." },
  { q: "What does Sayrinx learn from?", a: "Your own website, help docs, PDF guides and FAQs. Point it at them and it keeps up as they change." },
  { q: "Will it make things up?", a: "No. Sayrinx answers only from your own content. When it does not know, it says so and offers to pass the question to your team." },
  { q: "Does it work with screen readers?", a: "Yes. The chat window works with a keyboard and screen readers, and announces new messages as they arrive." },
  { q: "Can I try it before I pay?", a: "Yes. Every plan starts with a free 14-day trial, and you don't need a card to start." },
];

export default function Home() {
  return (
    <main className="stack">
      <Header current="/" tone="dark" />
      {/* Hero */}
      <section className="panel panel--dark on-dark hero" aria-labelledby="hero-title">
        <div className="hero__grid">
          <div className="hero__copy" id="content" tabIndex={-1}>
            <h1 id="hero-title" className="t-display-xl">
              Say it once. <br />
              Sayrinx answers <span className="accent hero__accent">every time.</span>
            </h1>
            <p className="t-body-lg muted">
              Sayrinx is an AI support agent. It learns your business from your site and docs, answers visitors in seconds and hands the tricky ones to your team.
            </p>
            <div className="actions">
              <PillLink href="/signup">Start free trial</PillLink>
              <Link href="/pricing" className="text-link">
                See pricing
              </Link>
            </div>
          </div>

          <div className="hero__media">
            <PhotoPlaceholder
              tone="dark"
              photo={heroPhone}
              small={heroPhoneSmall}
              alt="Woman smiling at her phone at a café table."
              className="hero__photo"
            />
            <p className="hero__chip t-label-md">
              <span className="live-dot" aria-hidden="true" /> Trained on your site and docs
            </p>
            <div className="hero__chat" aria-label="Example conversation" role="group">
              <p className="bubble hero__ask t-body-sm">
                <span className="visually-hidden">Visitor said: </span>Are you open on Sunday?
              </p>
              <p className="bubble bubble--bot hero__reply t-body-sm">
                <AgentStar size={14} />
                <span>
                  <span className="visually-hidden">Sayrinx said: </span>Yes, all 40 branches, 10 to 4.
                </span>
              </p>
            </div>
            <div className="notch notch--bl notch--pill">
              <PillLink href="/contact" variant="inverse" size="lg">
                See a live demo
              </PillLink>
            </div>
          </div>
        </div>
        <a href="#how-it-works" className="tab tab--bottom hero__tab">
          See how it works <Icon name="chevron-down" />
        </a>
      </section>

      <Marquee
        label="What Sayrinx learns from"
        items={["Your website", "Help centre", "PDF guides", "Product FAQs", "Policy documents", "Opening hours", "Course guides"]}
      />

      {/* Meet the agent */}
      <section className="panel meet" aria-labelledby="meet-title">
        <div className="meet__intro">
          <AgentTile size={64} />
          <h2 id="meet-title" className="t-h1">
            Meet Sayrinx, <span className="tt-second">your AI support agent</span>
          </h2>
        </div>
        <div className="meet__body">
          <p className="t-body-lg muted">It lives in the chat on your website, answers from what you’ve already written, and passes the rest to your team.</p>
          <ul className="meet__facts list-reset">
            {facts.map((f) => (
              <li key={f.title}>
                <span className="icon-tile">
                  <Icon name={f.icon} />
                </span>
                <div>
                  <p className="t-label-lg">{f.title}</p>
                  <p className="t-body-sm muted">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who it's for */}
      <section className="panel" aria-labelledby="who-title">
        <header className="split-head">
          <h2 id="who-title" className="t-h1">
            Who it’s for <span className="tt-second">any team, same questions</span>
          </h2>
          <p className="t-body-lg muted">If your team answers the same questions every day, Sayrinx can take them first.</p>
        </header>
        <ul className={`who who--${whoCols} list-reset`}>
          {audiences.map((a, i) => (
            <li key={a.who} className={`who__item${i < whoTall ? " who__item--tall" : ""}`}>
              <PhotoPlaceholder
                photo={a.photo}
                small={a.small}
                sizes="(max-width: 767px) 112px, (max-width: 1199px) 50vw, 33vw"
                focus={a.focus}
                alt={a.alt}
                className="who__photo"
              />
              <div className="who__text">
                <h3 className="t-h5">{a.who}</h3>
                <p className="t-body-sm muted">{a.includes}</p>
                <p className="t-body-sm who__asks">
                  <span className="visually-hidden">Their visitors ask: </span>“{a.asks}”
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* What it does */}
      <section className="features" aria-labelledby="features-title">
        <header className="section-head">
          <h2 id="features-title" className="t-display-lg">
            Support that keeps up <span className="tt-second">with every visitor</span>
          </h2>
          <p className="t-body-lg muted">
            Sayrinx answers the questions your team answers every day, so they can spend time on the ones that need them.
          </p>
        </header>

        <div className="bento bento--row1">
          <article className="card card--light">
            <ChatSnippet />
            <div>
              <h3 className="t-h4">Answers in seconds</h3>
              <p className="t-body-sm muted">Replies to visitors instantly, any hour of the day, in your brand’s voice.</p>
            </div>
          </article>

          <article className="card card--dark on-dark card--stat">
            <DayDial />
            <div>
              <p className="t-display-xl" aria-hidden="true">24/7</p>
              <h3 className="visually-hidden">Open 24 hours a day, 7 days a week</h3>
              <p className="t-body-sm muted">Sayrinx keeps answering after your team has gone home.</p>
            </div>
          </article>

          <NotchCard corner="tr" href="#hand-off" label="Hands off to your team" className="card--media on-dark">
            <Pattern kind="faceted" />
            <div className="glass">
              <h3 className="t-h5">Hands off to your team</h3>
              <p className="t-body-sm">When a question needs a person, the whole conversation goes with it.</p>
            </div>
          </NotchCard>
        </div>

        <div className="bento bento--row2">
          <NotchCard corner="br" href="#learn" label="Learns your business" className="card--dark on-dark">
            <div className="shot" aria-hidden="true">
              <Image src={knowledgeSources} alt="" placeholder="blur" sizes="(max-width: 1023px) 100vw, 640px" />
            </div>
            <div>
              <h3 className="t-h4">Learns your business</h3>
              <p className="t-body-sm muted">Point it at your site, docs and FAQs. It keeps up as they change.</p>
            </div>
          </NotchCard>

          <article className="card card--light card--photo">
            <div className="card--photo__art">
              <PhotoPlaceholder
                photo={supportTeam}
                small={supportTeamSmall}
                focus="60% 20%"
                alt="Two support teammates working through a question together on one laptop."
                className="card--photo__img"
              />
              <div className="card--photo__note t-caption" aria-hidden="true">
                <ConfidenceMeter />
                <span className="card--photo__handoff">
                  <Icon name="team" size={16} /> Passed to your team
                </span>
              </div>
            </div>
            <div>
              <h3 className="t-h4">You set when your team steps in</h3>
              <p className="t-body-sm muted">
                Sayrinx checks its confidence before every reply. Below the level you set, it passes the chat to your team instead of guessing.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Product flow */}
      <section className="panel panel--dark on-dark flow-panel" id="how-it-works" aria-labelledby="flow-title">
        <div className="container">
          <header className="split-head">
            <h2 id="flow-title" className="t-h1">
              How Sayrinx works <span className="tt-second">from question to resolved</span>
            </h2>
            <p className="t-body-lg muted">Three parts, one agent. See each one at work.</p>
          </header>
          <ProductFlow />
        </div>
      </section>

      {/* Dashboard showcase */}
      <section className="panel dash" aria-labelledby="dash-title">
        <div className="container">
          <header className="split-head">
            <h2 id="dash-title" className="t-h1">
              Your side of Sayrinx <span className="tt-second">one calm dashboard</span>
            </h2>
            <p className="t-body-lg muted">What the agent did today, who is waiting for a person, and the dial that decides when it hands off.</p>
          </header>
          <div className="dash__grid">
            <div className="dash__main">
              <ScreenFrame
                src={overview}
                alt="Dashboard overview: 12,840 conversations today, 86% answered by Sayrinx, 1,798 handed to the team, a 4 second median first reply, and the latest conversations with their status."
                caption="Sample screen. Names and figures are examples."
              >
                {dashNotes.map((n) => (
                  <Hotspot key={n.title} {...n} />
                ))}
              </ScreenFrame>
              <ul className="dash__notes list-reset">
                {dashNotes.map((n) => (
                  <li key={n.title}>
                    <span className="hotspot__dot dash__dot" aria-hidden="true">
                      <Icon name="plus" />
                    </span>
                    <div>
                      <h3 className="t-h5">{n.title}</h3>
                      <p className="t-body-sm muted">{n.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dash__side">
              <ScreenFrame
                src={overviewMobile}
                kind="phone"
                sizes="320px"
                alt="The same overview on a phone: conversation count, share answered by Sayrinx, and the latest conversations."
              />
              <p className="t-h5">And in your pocket</p>
              <p className="t-body-sm muted">The dashboard works on a phone, so you can take over a chat from anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="tech" aria-labelledby="tech-title">
        <header className="section-head">
          <h2 id="tech-title" className="t-display-lg">
            <AgentStar size={44} className="accent tech__star" /> What happens when a visitor asks
            <span className="tt-second">in a few seconds</span>
          </h2>
          <p className="t-body-lg muted">
            Under the hood, Sayrinx uses retrieval-augmented generation. It finds the right passage in your own content first, then a language model writes the
            reply from it.
          </p>
        </header>
        <ol className="pipeline list-reset">
          {pipeline.map((p, i) => (
            <li key={p.verb} className={`card ${i === pipeline.length - 1 ? "card--dark on-dark" : "card--light"} pipe`}>
              <div className="pipe__top">
                <span className={`icon-tile ${i === pipeline.length - 1 ? "icon-tile--brand" : ""}`}>
                  <Icon name={p.icon} />
                </span>
                <span className="pipe__step t-label-md muted">{p.tech}</span>
              </div>
              <div>
                <h3 className="t-h4">{p.title}</h3>
                <p className="t-body-sm muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="panel panel--dark on-dark guardrails">
          <h3 className="t-h3">Guardrails you control</h3>
          <ul className="guardrails__list list-reset">
            {guardrails.map((g) => (
              <li key={g.title}>
                <Icon name={g.icon} />
                <p className="t-label-lg">{g.title}</p>
                <p className="t-body-sm muted">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="panel story" aria-labelledby="story-title">
        <PhotoPlaceholder
          photo={teamScreen}
          small={teamScreenSmall}
          focus="73% 10%"
          alt="Four colleagues gathered around one computer screen in an office."
          className="story__photo"
        />
        <div className="story__copy">
          <h2 id="story-title" className="t-h2">
            Made for the people <span className="tt-second">who do the answering</span>
          </h2>
          <p className="muted">
            Whether support is one person or a whole department, Sayrinx learns from your own pages and answers in your words. Your team keeps its time for the questions that need a person.
          </p>
          <ul className="checklist list-reset">
            {["Answers from your own site, docs and FAQs", "Hands over to your team when a person is needed", "Says so when it does not know"].map((t) => (
              <li key={t}>
                <span className="check-chip" aria-hidden="true">
                  <Icon name="check" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <PillLink href="#how-it-works" variant="outline" size="md">
            See how it works
          </PillLink>
        </div>
        <FeatherBand className="story__band" />
      </section>

      {/* Steps */}
      <section className="panel steps" id="get-started" aria-labelledby="steps-title">
        <div className="container">
          <header className="steps__head">
            <h2 id="steps-title" className="t-display-lg">
              Live in minutes <span className="tt-second">no developer needed</span>
            </h2>
            <p className="muted">Two steps to go live, one to make it better.</p>
          </header>
          <ol className="steps__list list-reset">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className={`icon-tile step__icon ${i === 0 ? "icon-tile--brand" : ""}`}>
                  <Icon name={s.icon} />
                </span>
                <h3 className="t-h5">
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="t-body-sm muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing-teaser" aria-labelledby="pricing-title">
        <header className="section-head">
          <h2 id="pricing-title" className="t-display-lg">
            Simple pricing <span className="tt-second">that grows with you</span>
          </h2>
          <p className="t-body-lg muted">Start free for 14 days. Change or cancel any time.</p>
        </header>
        <PricingCards />
      </section>

      <Faq
        id="faq"
        title="Questions,"
        second="answered"
        lead={
          <>
            Still curious? Ask Sayrinx in the corner of this page, or{" "}
            <Link href="/contact" className="inline-link">
              write to our team
            </Link>
            .
          </>
        }
        items={faqs}
      />

      <CtaPanel pattern="ember" />
    </main>
  );
}
