import { Icon } from "./Icon";

// shortcut: grey box with the shoot brief from Figma; replace with next/image once real photos exist.
export function PhotoPlaceholder({
  brief,
  tone = "light",
  className,
}: {
  brief: string;
  tone?: "light" | "dark" | "warm";
  className?: string;
}) {
  return (
    <div className={`photo photo--${tone} ${className ?? ""}`} aria-hidden="true">
      <Icon name="user" />
      <p className="t-caption">{brief}</p>
    </div>
  );
}
