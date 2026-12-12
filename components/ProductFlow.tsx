import type { StaticImageData } from "next/image";
import conversations from "@/assets/screens/conversations.png";
import knowledge from "@/assets/screens/knowledge.png";
import { AgentStar } from "./AgentMark";
import { ChatWidget } from "./ChatWidget";
import { FlowStack } from "./FlowStack";
import { Icon, type IconName } from "./Icon";
import { Pattern } from "./Pattern";
import { ScreenFrame } from "./ScreenFrame";

type Step = {
  id: string;
  name: string;
  line: string;
  title: string;
  points: { icon: IconName; title: string; body: string }[];
  /** A dashboard screen, or omit to show the chat widget. */
  screen?: StaticImageData;
  alt?: string;
};

const steps: Step[] = [
  {
    id: "learn",
    name: "Learn",
    line: "It reads what you already wrote",
    title: "Point Sayrinx at your site and documents",
    points: [
      { icon: "book", title: "Add your sources", body: "Website, help centre, PDFs and FAQs, read in minutes." },
      { icon: "pulse", title: "Stays up to date", body: "When a page changes, Sayrinx reads it again." },
      { icon: "alert", title: "Shows the gaps", body: "Questions it couldn’t answer are listed for you to fill." },
    ],
    screen: knowledge,
    alt: "Knowledge screen: 48 sources and 2,746 pages learned, 94% of answers with a source, and a list of questions without an answer.",
  },
  {
    id: "answer",
    name: "Answer",
    line: "It replies to visitors in seconds",
    title: "Visitors get an answer, not a wait",
    points: [
      { icon: "clock", title: "Any hour", body: "Answers in seconds, in your brand’s voice." },
      { icon: "link", title: "Shows its source", body: "Every answer links the page it came from." },
      { icon: "shield", title: "Answers, doesn’t act", body: "It can’t book, cancel or change orders. It passes those to your team." },
    ],
  },
  {
    id: "hand-off",
    name: "Hand off",
    line: "It knows when to step aside",
    title: "Hard questions go to a person, with the whole story",
    points: [
      { icon: "settings", title: "Knows its limits", body: "When it isn’t sure enough, it passes the chat to your team." },
      { icon: "chat", title: "The whole story", body: "Your teammate sees the conversation and the sources used." },
      { icon: "user", title: "One-click takeover", body: "The visitor is told a person is on the way." },
    ],
    screen: conversations,
    alt: "Conversations screen: Sayrinx was unsure whether a newly qualified driver is covered, so it handed the chat to the team. A Take over button waits at the bottom.",
  },
];

/** Product flow: every step is on the page, so nothing waits for a click. The cards stack like folders as
    you scroll; where a card fits the screen, the names of earlier steps stay in view (design/agent-mark-and-showcase.md). */
export function ProductFlow() {
  return (
    <FlowStack>
      {steps.map((s) => (
        <li key={s.id} id={s.id} className="flow__step">
          <p className="flow__head">
            <span className="t-label-lg">{s.name}</span>
            <span className="t-body-sm flow__line">{s.line}</span>
          </p>
          <div className="flow__body">
            <div className="flow__copy">
              <h3 className="t-h3">
                <AgentStar size={22} className="accent" /> {s.title}
              </h3>
              <ul className="flow__points list-reset">
                {s.points.map((p) => (
                  <li key={p.title} className="flow__point">
                    <Icon name={p.icon} />
                    <div>
                      <p className="t-label-lg">{p.title}</p>
                      <p className="t-body-sm flow__point-body">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {s.screen ? (
              <ScreenFrame src={s.screen} alt={s.alt ?? ""} caption="Sample screen. Names and figures are examples." />
            ) : (
              <div className="flow__stage">
                <Pattern kind="faceted" />
                <ChatWidget />
              </div>
            )}
          </div>
        </li>
      ))}
    </FlowStack>
  );
}
