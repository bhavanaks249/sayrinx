"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { describedBy, EMAIL, ErrorSummary, FieldError, type Errors } from "./FormParts";
import { Icon } from "./Icon";
import { PillButton } from "./Pill";

const MAX = 500;

function validate(data: FormData): Errors {
  const e: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "");
  if (!name) e.name = "Enter your name";
  if (!email) e.email = "Enter your work email";
  else if (!EMAIL.test(email)) e.email = "Enter an email address like name@company.com";
  if (message.length > MAX) e.message = `Keep your message to ${MAX} characters or fewer`;
  return e;
}

/** Contact form. Errors: summary at the top (focused) plus a message under each field. */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status === "sending") return;
    const found = validate(new FormData(ev.currentTarget));
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    // shortcut: no API yet, so this only simulates a send. Replace with a POST to the backend.
    setTimeout(() => setStatus("sent"), 800);
  }

  if (status === "sent") {
    return (
      <div className="form-card form-card--done" role="status">
        <span className="icon-tile icon-tile--brand" aria-hidden="true">
          <Icon name="check" />
        </span>
        <h2 ref={doneRef} tabIndex={-1} className="t-h3">
          Message sent
        </h2>
        <p className="muted">Thanks for writing. A person on our team will reply within one working day.</p>
      </div>
    );
  }

  return (
    <form className="form-card" noValidate onSubmit={onSubmit} aria-labelledby="form-title" aria-busy={status === "sending"}>
      <h2 id="form-title" className="t-h4">
        Send us a message
      </h2>

      <ErrorSummary ref={summaryRef} errors={errors} />

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" placeholder="Sam Rivera" aria-invalid={!!errors.name} aria-describedby={describedBy("name", errors)} />
          <FieldError name="name" errors={errors} />
        </div>
        <div className="field">
          <label htmlFor="website">Company website</label>
          <input id="website" name="website" autoComplete="url" inputMode="url" placeholder="yourcompany.com" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("email", errors, true)}
        />
        <p id="email-help" className="field__help t-caption">
          We’ll send your trial details here.
        </p>
        <FieldError name="email" errors={errors} />
      </div>

      <div className="field">
        <label htmlFor="message">How can we help?</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Tell us about your support volume"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message", errors, true)}
        />
        <p id="message-help" className="field__help t-caption">
          Optional · up to {MAX} characters
        </p>
        <FieldError name="message" errors={errors} />
      </div>

      <label className="checkbox">
        <input type="checkbox" name="updates" />
        Email me product updates
      </label>

      <PillButton type="submit" full busy={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </PillButton>
      <p className="field__help t-caption">We use your details only to reply to this message.</p>
    </form>
  );
}
