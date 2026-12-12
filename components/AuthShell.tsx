import type { StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { PillLink } from "./Pill";
import { Prefs } from "./Prefs";

/** Log in, Sign up and Reset password (Figma 130:2734, 130:2923, 130:3129): a form panel with its own top bar and
    footer row, beside a 532px dark photo panel. No site nav or big footer: one primary action per screen. */
export function AuthShell({
  prompt,
  switchTo,
  photo,
  alt,
  card,
  children,
}: {
  prompt: string;
  switchTo: { href: string; label: string };
  photo: StaticImageData;
  alt: string;
  card?: { title: string; body: string };
  children: ReactNode;
}) {
  return (
    <div className="auth">
      <div className="panel auth__panel">
        <header className="auth__bar">
          <Link href="/" className="auth__logo">
            <Logo />
            <span className="visually-hidden">Sayrinx home</span>
          </Link>
          <p className="auth__switch t-body-sm">
            <span className="muted">{prompt}</span>
            <PillLink href={switchTo.href} variant="outline" size="md">
              {switchTo.label}
            </PillLink>
          </p>
        </header>
        <main id="content" tabIndex={-1} className="auth__main">
          {children}
        </main>
        <footer className="auth__foot t-caption">
          <Prefs />
          <p className="muted">© 2026 Sayrinx</p>
          <nav aria-label="Legal">
            <ul className="list-reset">
              {[
                ["Privacy", "/privacy"],
                ["Terms", "/terms"],
                ["Refunds", "/refunds"],
                ["Accessibility", "/accessibility"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </footer>
      </div>
      <div className="auth__media">
        <PhotoPlaceholder photo={photo} alt={alt} tone="dark" className="auth__photo" />
        {card && (
          // Text on a photo always sits on a solid card (handoff "Text on photos and patterns").
          <div className="auth__card" aria-hidden="true">
            <p className="t-h5">{card.title}</p>
            <p className="t-body-sm muted">{card.body}</p>
          </div>
        )}
      </div>
    </div>
  );
}
