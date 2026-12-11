"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { describedBy, EMAIL, ErrorSummary, FieldError, type Errors } from "./FormParts";
import { Icon } from "./Icon";
import { PillButton } from "./Pill";

const MIN_PASSWORD = 12;

type Status = "idle" | "sending" | "sent";

/** Shared submit flow: validate, focus the error summary on failure, else run `done` after a simulated wait. */
function useAuthForm(validate: (d: FormData) => Errors, done: (d: FormData) => void) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const summaryRef = useRef<HTMLDivElement>(null);

  function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status !== "idle") return;
    const data = new FormData(ev.currentTarget);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    // shortcut: no API yet, so this only simulates the request. Replace with a call to the backend.
    setTimeout(() => {
      setStatus("sent");
      done(data);
    }, 800);
  }

  return { errors, status, summaryRef, onSubmit };
}

function checkEmail(data: FormData, e: Errors) {
  const email = String(data.get("email") ?? "").trim();
  if (!email) e.email = "Enter your work email";
  else if (!EMAIL.test(email)) e.email = "Enter an email address like name@company.com";
}

function EmailField({ errors }: { errors: Errors }) {
  return (
    <div className="field">
      <label htmlFor="email">Work email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="name@company.com"
        aria-invalid={!!errors.email}
        aria-describedby={describedBy("email", errors)}
      />
      <FieldError name="email" errors={errors} />
    </div>
  );
}

/** Password field plus the "Show password" checkbox (handoff: a checkbox, not an eye icon). */
function PasswordField({ errors, isNew, aside }: { errors: Errors; isNew?: boolean; aside?: ReactNode }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type={shown ? "text" : "password"}
          autoComplete={isNew ? "new-password" : "current-password"}
          aria-invalid={!!errors.password}
          aria-describedby={describedBy("password", errors, isNew)}
        />
        {isNew && (
          <p id="password-help" className="field__help t-caption">
            At least {MIN_PASSWORD} characters.
          </p>
        )}
        <FieldError name="password" errors={errors} />
      </div>
      <div className="auth-form__row">
        <label className="checkbox">
          <input type="checkbox" checked={shown} onChange={(e) => setShown(e.target.checked)} aria-controls="password" />
          Show password
        </label>
        {aside}
      </div>
    </>
  );
}

function Busy({ status, children }: { status: Status; children: ReactNode }) {
  return (
    <PillButton type="submit" full busy={status !== "idle"}>
      {status === "idle" ? children : "One moment…"}
    </PillButton>
  );
}

/** Confirmation that replaces a form once it is sent. Focus moves to its heading. */
function Done({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="auth-form auth-form--done" role="status">
      <span className="icon-tile icon-tile--brand" aria-hidden="true">
        <Icon name="check" />
      </span>
      <h1 ref={ref} tabIndex={-1} className="t-h2">
        {title}
      </h1>
      {children}
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const { errors, status, summaryRef, onSubmit } = useAuthForm(
    (data) => {
      const e: Errors = {};
      checkEmail(data, e);
      if (!String(data.get("password") ?? "")) e.password = "Enter your password";
      return e;
    },
    // shortcut: the dashboard isn't built, so this lands on the "not ready yet" page.
    () => router.push("/dashboard"),
  );

  return (
    <form className="auth-form" noValidate onSubmit={onSubmit} aria-labelledby="auth-title" aria-busy={status === "sending"}>
      <div className="auth-form__head">
        <h1 id="auth-title" className="t-h2">
          Welcome back
        </h1>
        <p className="muted">Log in to see what your visitors asked today.</p>
      </div>
      <ErrorSummary ref={summaryRef} errors={errors} />
      <EmailField errors={errors} />
      <PasswordField
        errors={errors}
        aside={
          <Link href="/reset-password" className="inline-link t-body-sm">
            Forgot password?
          </Link>
        }
      />
      <Busy status={status}>Log in</Busy>
    </form>
  );
}

export function SignupForm() {
  const [email, setEmail] = useState("");
  const { errors, status, summaryRef, onSubmit } = useAuthForm(
    (data) => {
      const e: Errors = {};
      if (!String(data.get("name") ?? "").trim()) e.name = "Enter your name";
      checkEmail(data, e);
      const pw = String(data.get("password") ?? "");
      if (!pw) e.password = "Choose a password";
      else if (pw.length < MIN_PASSWORD) e.password = `Use at least ${MIN_PASSWORD} characters for your password`;
      return e;
    },
    (data) => setEmail(String(data.get("email")).trim()),
  );

  if (status === "sent")
    return (
      <Done title="Check your email">
        <p className="muted">
          We sent a link to <strong>{email}</strong>. Open it to confirm your address and set up your assistant.
        </p>
        <p className="t-body-sm muted">
          Nothing there after a few minutes? Check your spam folder, or{" "}
          <Link href="/contact" className="inline-link">
            write to us
          </Link>
          .
        </p>
      </Done>
    );

  return (
    <form className="auth-form" noValidate onSubmit={onSubmit} aria-labelledby="auth-title" aria-busy={status === "sending"}>
      <div className="auth-form__head">
        <h1 id="auth-title" className="t-h2">
          Start your free trial
        </h1>
        <p className="muted">14 days free. No card needed.</p>
      </div>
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
      <EmailField errors={errors} />
      <PasswordField errors={errors} isNew />
      <Busy status={status}>Create account</Busy>
      <p className="t-caption muted">
        By creating an account you agree to the{" "}
        <Link href="/terms" className="inline-link">
          Terms
        </Link>{" "}
        and the{" "}
        <Link href="/privacy" className="inline-link">
          Privacy policy
        </Link>
        .
      </p>
    </form>
  );
}

export function ResetForm() {
  const [email, setEmail] = useState("");
  const { errors, status, summaryRef, onSubmit } = useAuthForm(
    (data) => {
      const e: Errors = {};
      checkEmail(data, e);
      return e;
    },
    (data) => setEmail(String(data.get("email")).trim()),
  );

  if (status === "sent")
    return (
      <Done title="Check your email">
        {/* Same message whether or not the account exists, so the form can't be used to find accounts. */}
        <p className="muted">
          If an account uses <strong>{email}</strong>, we’ve sent it a link to choose a new password.
        </p>
        <Link href="/login" className="text-link">
          Back to log in
        </Link>
      </Done>
    );

  return (
    <form className="auth-form" noValidate onSubmit={onSubmit} aria-labelledby="auth-title" aria-busy={status === "sending"}>
      <div className="auth-form__head">
        <h1 id="auth-title" className="t-h2">
          Reset your password
        </h1>
        <p className="muted">Enter your work email and we will send you a link to choose a new one.</p>
      </div>
      <ErrorSummary ref={summaryRef} errors={errors} />
      <EmailField errors={errors} />
      <Busy status={status}>Send reset link</Busy>
      <Link href="/login" className="text-link auth-form__back">
        Back to log in
      </Link>
    </form>
  );
}
