"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Logo } from "./Logo";
import { PillLink } from "./Pill";
import { Prefs } from "./Prefs";

const links = [
  { href: "/", label: "Product" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
  { href: "/behind-the-voice", label: "Behind the Voice" },
];

/** Sticky floating nav. It sits over the first panel, then gains a solid bar once the page scrolls. `current` is this page's href. */
export function Header({ current, tone = "light" }: { current: string; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: focus moves in, Escape closes and returns focus to the button, a click or Tab outside closes.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    // A tap, click or Tab anywhere outside the bar and its panel closes it; focus stays where the visitor put it.
    const onOutside = (e: Event) => {
      if (!buttonRef.current?.closest("header")?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <div className="site-header-wrap" data-stuck={stuck || undefined}>
    <header className={`site-header site-header--${tone} ${tone === "dark" ? "on-dark" : ""}`}>
      <Link href="/" className="site-header__logo">
        <Logo />
        <span className="visually-hidden">Sayrinx home</span>
      </Link>

      <nav aria-label="Main" className="site-header__nav">
        <ul className="nav-pill list-reset">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="nav-link" aria-current={l.href === current ? "page" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="site-header__actions">
        <Link href="/login" className="text-link site-header__login">
          Log in
        </Link>
        <PillLink href="/signup" size="md" variant={tone === "dark" ? "inverse" : "secondary"}>
          Start free trial
        </PillLink>
        <button
          ref={buttonRef}
          type="button"
          className={`icon-btn site-header__menu-btn ${tone === "dark" ? "icon-btn--brand" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {/* The Icon "menu" glyph as three lines, so they can fold into the "close" cross (marketing.css "Menu button"). */}
          <svg className="menu-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
          <span className="visually-hidden">{open ? "Close menu" : "Menu"}</span>
        </button>
      </div>

      <div id="mobile-menu" ref={menuRef} className="mobile-menu" hidden={!open}>
        <ul className="list-reset">
          {links.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as CSSProperties}>
              <Link
                href={l.href}
                className="mobile-menu__link t-h3"
                aria-current={l.href === current ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li style={{ "--i": links.length } as CSSProperties}>
            <Link href="/login" className="mobile-menu__link t-h3" onClick={() => setOpen(false)}>
              Log in
            </Link>
          </li>
        </ul>
        <div className="mobile-menu__cta" style={{ "--i": links.length + 1 } as CSSProperties}>
          <PillLink href="/signup" full>
            Start free trial
          </PillLink>
          <Prefs labels />
        </div>
      </div>
    </header>
    </div>
  );
}
