import { AgentStar } from "./AgentMark";
import { Icon } from "./Icon";
import { FeatherBand } from "./Pattern";

/**
 * The Sayrinx chat window, drawn in HTML so its sample copy stays true to what the product does
 * (it answers questions; it doesn't book, cancel or change orders). Mirrors Chat/Window, View=Conversation (Figma 64:148).
 */
export function ChatWidget() {
  return (
    <div
      className="widget"
      role="img"
      aria-label="The Sayrinx chat window: a visitor asks whether the shop delivers on Sundays, and Sayrinx answers with the hours and a link to the delivery policy."
    >
      <div className="widget__head on-dark">
        <span className="widget__avatar">
          <AgentStar size={18} />
        </span>
        <span className="widget__title">
          <span className="t-label-lg">Sayrinx</span>
          <span className="t-caption widget__sub">AI assistant · replies in seconds</span>
        </span>
        <Icon name="chevron-down" size={20} />
        <Icon name="close" size={20} />
      </div>
      <FeatherBand />
      <div className="widget__body">
        <p className="widget__day t-caption">Today</p>
        <p className="bubble bubble--bot t-body-sm">Hi, I’m Sayrinx, an AI assistant for this shop. Ask me about delivery, returns or opening hours.</p>
        <p className="bubble bubble--visitor t-body-sm">Do you deliver on Sundays?</p>
        <p className="bubble bubble--bot t-body-sm">Yes. Sundays 10am to 4pm, within 5 miles of the shop.</p>
        <p className="widget__source t-caption">From: Delivery policy</p>
        <p className="widget__replies">
          <span className="t-label-md">Delivery area</span>
          <span className="t-label-md">Talk to a person</span>
        </p>
        <p className="widget__input t-body-sm">
          Ask a question
          <span className="widget__send">
            <Icon name="arrow-right" size={20} />
          </span>
        </p>
        <p className="widget__note t-caption">Sayrinx is an AI assistant and can make mistakes.</p>
      </div>
    </div>
  );
}
