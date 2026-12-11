"use client";

import type { StaticImageData } from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import conversations from "@/assets/screens/conversations.png";
import knowledge from "@/assets/screens/knowledge.png";
import { AgentStar } from "./AgentMark";
import { ChatWidget } from "./ChatWidget";
import { Icon, type IconName } from "./Icon";
import { Pattern } from "./Pattern";
import { ScreenFrame } from "./ScreenFrame";

type Step = {
  key: string;
  tab: string;
  line: string;
  title: string;
  points: { icon: IconName; title: string; body: string }[];
  /** A dashboard screen, or omit to show the chat widget. */
  screen?: StaticImageData;
  alt?: string;
  agent?: boolean; // the agent acts in this step: show the star
};

const steps: Step[] = [
  {
    key: "learn",
    tab: "Learn",
    line: "It reads what you already wrote",
    title: "Point Sayrinx at your site and documents",
    points: [
      { icon: "book", title: "Add your sources", body: "Website, help centre, PDFs and FAQs, read in minutes." },
      { icon: "pulse", title: "Stays up to date", body: "When a page changes, Sayrinx reads it again." },
      { icon: "alert", title: "Shows the gaps", body: "Questions it couldn’t answer are listed for you to fill." },
    ],
    screen: knowledge,
    alt: "Knowledge screen: 12 sources and 348 pages learned, 94% of answers with a source, and a list of questions without an answer.",
    agent: true,
  },
  {
    key: "answer",
    tab: "Answer",
    line: "It replies to visitors in seconds",
    title: "Visitors get an answer, not a wait",
    points: [
      { icon: "clock", title: "Any hour", body: "Answers in seconds, in your brand’s voice." },
      { icon: "link", title: "Shows its source", body: "Every answer links the page it came from." },
      { icon: "shield", title: "Answers, doesn’t act", body: "It can’t book, cancel or change orders. It passes those to your team." },
    ],
    agent: true,
  },
  {
    key: "handoff",
    tab: "Hand off",
    line: "It knows when to step aside",
    title: "Hard questions go to a person, with the whole story",
    points: [
      { icon: "settings", title: "Knows its limits", body: "When it isn’t sure enough, it passes the chat to your team." },
      { icon: "chat", title: "The whole story", body: "Your teammate sees the conversation and the sources used." },
      { icon: "user", title: "One-click takeover", body: "The visitor is told a person is on the way." },
    ],
    screen: conversations,
    alt: "Conversations screen: Sayrinx was unsure whether an order address can change after shipping, so it handed the chat to the team. A Take over button waits at the bottom.",
    agent: true,
  },
];

/** Product flow as tabs: arrow keys move between steps, each step shows a real screen. */
export function ProductFlow() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: KeyboardEvent) {
    const last = steps.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="flow">
      <div className="flow__tabs" role="tablist" aria-label="How Sayrinx works" onKeyDown={onKey}>
        {steps.map((s, i) => (
          <button
            key={s.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`flow-tab-${s.key}`}
            role="tab"
            type="button"
            className="flow__tab"
            aria-selected={i === active}
            aria-controls={`flow-panel-${s.key}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            <span className="flow__tab-text">
              <span className="t-label-lg">{s.tab}</span>
              <span className="t-body-sm flow__line">{s.line}</span>
            </span>
          </button>
        ))}
      </div>

      {steps.map((s, i) => (
        <div
          key={s.key}
          id={`flow-panel-${s.key}`}
          role="tabpanel"
          aria-labelledby={`flow-tab-${s.key}`}
          className="flow__panel"
          hidden={i !== active}
        >
          <div className="flow__copy">
            <h3 className="t-h3">
              {s.agent && <AgentStar size={22} className="accent" />} {s.title}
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
      ))}
    </div>
  );
}
