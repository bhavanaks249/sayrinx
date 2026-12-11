// The agent mark: a four-point star that means "the AI agent did this" (design/agent-mark-and-showcase.md).
// Use it only where Sayrinx-the-agent acts or speaks; never as decoration or a bullet.
const STAR = "M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5C11.3 16.9 7.1 12.7 1.5 12 7.1 11.3 11.3 7.1 12 1.5z";

/** Inline star. Takes currentColor: P600 on light grounds (text-link), P400 on dark. */
export function AgentStar({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg className={`agent-star ${className ?? ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

/** Star on the brand tile (P400 fill, N900 star, glow). The only orange-fill use of the mark. */
export function AgentTile({ size = 48 }: { size?: number }) {
  return (
    <span className="agent-tile" style={{ width: size, height: size }} aria-hidden="true">
      <AgentStar size={Math.round(size * 0.5)} />
    </span>
  );
}
