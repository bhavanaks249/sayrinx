import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { WaveDisc } from "./WaveDisc";

type PillProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "inverse";
  size?: "lg" | "md";
  icon?: IconName;
  full?: boolean;
};

function classes({ variant = "primary", size = "lg", full }: PillProps) {
  return ["pill", `pill--${variant}`, size === "md" && "pill--md", full && "pill--full"].filter(Boolean).join(" ");
}

function Inner({ children, icon = "arrow-right", busy }: PillProps & { busy?: boolean }) {
  return (
    <>
      <span>{children}</span>
      <span className="pill__disc">{busy ? <WaveDisc /> : <Icon name={icon} />}</span>
    </>
  );
}

/** Action pill as a link. The disc is decoration; the whole pill is one target. */
export function PillLink({ href, ...p }: PillProps & { href: ComponentProps<typeof Link>["href"] }) {
  return (
    <Link href={href} className={classes(p)}>
      <Inner {...p} />
    </Link>
  );
}

/** Action pill as a button. `busy`: the disc plays the wave loader and the button reports itself unavailable
    (aria-disabled, so it keeps focus and its name). The label should say what is happening. */
export function PillButton({
  type = "button",
  busy,
  ...p
}: PillProps & { busy?: boolean } & Omit<ComponentProps<"button">, "children" | "className">) {
  const { variant, size, icon, full, children, ...rest } = p;
  return (
    <button type={type} className={classes({ variant, size, full, children })} aria-disabled={busy || undefined} {...rest}>
      <Inner icon={icon} busy={busy}>
        {children}
      </Inner>
    </button>
  );
}
