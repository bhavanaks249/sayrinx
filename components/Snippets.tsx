import { AgentStar } from "./AgentMark";
import { Icon } from "./Icon";

/* Small product illustrations for feature cards. Built in HTML so they stay sharp and
   on-brand. They are decorative (aria-hidden): the card's heading and link carry the meaning.
   Sample content only. */

export function ChatSnippet() {
  return (
    <div className="snip" aria-hidden="true">
      <p className="chat-card__head t-caption">
        <AgentStar size={14} /> Sayrinx · AI agent
      </p>
      <p className="bubble bubble--visitor t-body-sm">When do applications close?</p>
      <p className="bubble bubble--bot t-body-sm">On 31 March at 5pm. Want the application guide?</p>
      <p className="snip__meta t-caption">
        <Icon name="clock" /> Answered in 1.8 s <span className="snip__sep" /> <Icon name="link" /> Application guide
      </p>
    </div>
  );
}

/** A 24-hour dial: grey hours are when your team is in (9 to 5), orange is Sayrinx covering the rest. */
export function DayDial() {
  return (
    <div className="dial" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="dial__ring">
        {Array.from({ length: 24 }, (_, h) => (
          <line
            key={h}
            x1="60"
            y1="10"
            x2="60"
            y2="22"
            transform={`rotate(${h * 15} 60 60)`}
            className={h >= 9 && h < 17 ? "dial__team" : "dial__agent"}
          />
        ))}
      </svg>
      <AgentStar size={28} className="dial__star" />
      <ul className="dial__key list-reset t-caption">
        <li>
          <span className="dial__swatch dial__swatch--team" /> Your team, 9 to 5
        </li>
        <li>
          <span className="dial__swatch dial__swatch--agent" /> Sayrinx, every other hour
        </li>
      </ul>
    </div>
  );
}

/* Behind the Voice promises: each card shows its promise happening. */

/** "Answers in your words": the three kinds of source, with the one this answer came from marked. */
export function SourcesSnippet() {
  const sources = [
    { icon: "globe" as const, name: "yourcollege.com/admissions" },
    { icon: "docs" as const, name: "Course guide 2026.pdf", used: true },
    { icon: "book" as const, name: "FAQ · Term dates" },
  ];
  return (
    <div className="snip" aria-hidden="true">
      <ul className="list-reset snip__sources">
        {sources.map((s) => (
          <li key={s.name} className={s.used ? "snip__source snip__source--used" : "snip__source"}>
            <Icon name={s.icon} size={16} />
            <span className="t-body-sm">{s.name}</span>
            {s.used && <Icon name="check" size={16} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "A person is always in reach": Sayrinx passes the chat to the team, history included. */
export function HandoffSnippet() {
  return (
    <div className="snip" aria-hidden="true">
      <p className="bubble bubble--visitor t-body-sm">Can I defer my place until next year?</p>
      <div className="snip__handoff t-caption">
        <span className="snip__who">
          <AgentStar size={14} /> Sayrinx
        </span>
        <Icon name="arrow-right" size={16} />
        <span className="snip__who snip__who--team">
          <Icon name="team" size={16} /> Your team
        </span>
      </div>
    </div>
  );
}

/** "Honest about what it knows": confidence sits under the line you set, so it brings in the team. */
export function HonestSnippet() {
  return (
    <div className="snip" aria-hidden="true">
      <p className="bubble bubble--bot t-body-sm">Let me check with the team, so you get the right answer.</p>
      <ConfidenceMeter />
    </div>
  );
}

/** How sure Sayrinx is (the fill) against the level you set (the orange line). */
export function ConfidenceMeter() {
  return (
    <div className="snip__confidence t-caption" aria-hidden="true">
      <span>Confidence</span>
      <span className="snip__meter">
        <span className="snip__meter-fill" style={{ width: "38%" }} />
        <span className="snip__meter-line" style={{ left: "70%" }} />
      </span>
    </div>
  );
}
