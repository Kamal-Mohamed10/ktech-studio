"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/Icon";
import { InstagramButtons } from "@/components/Instagram";
import {
  contactFields,
  emptyContactValues,
  interestLabel,
  limits,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactState,
  type ContactValues,
} from "@/lib/contact";
import { sendViaFormSubmit } from "@/lib/formsubmit";
import { interestAliases, serviceInterests, site } from "@/lib/site";
import { submitContact } from "./actions";

const initialState: ContactState = { status: "idle" };

function mailtoFor(v: ContactValues) {
  const subject = `Project inquiry: ${v.business || "New project"}`;
  const body = [
    `Name: ${v.name}`,
    `Business: ${v.business}`,
    `Email: ${v.email}`,
    `Website / social: ${v.website || "—"}`,
    `Service interest: ${v.interest ? interestLabel(v.interest) : "—"}`,
    "",
    v.message,
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Field({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: ContactField;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm text-paper">
        <span>
          {label}
          {!optional && (
            <span className="text-paper" aria-hidden="true">
              {" "}
              *
            </span>
          )}
        </span>
        {optional && (
          <span className="text-xs font-normal text-faint">
            <span className="sr-only"> (</span>Optional<span className="sr-only">)</span>
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-faint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
          <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
              clipRule="evenodd"
            />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("interest") ?? "";
  const preselected =
    requested === "unsure" ? "unsure" : (interestAliases[requested] ?? "");

  const [state, formAction, actionPending] = useActionState(submitContact, initialState);
  // Browser-side delivery (FormSubmit) after the server has validated the inquiry.
  const [delivery, setDelivery] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const pending = actionPending || delivery === "sending";
  const [values, setValues] = useState<ContactValues>({ ...emptyContactValues, interest: preselected });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [focusTarget, setFocusTarget] = useState(0);

  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Sync server responses into local state (adjusting state during render).
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    if (state.status === "invalid") {
      setErrors(state.errors);
      setFocusTarget((n) => n + 1);
    }
    setDelivery(state.status === "deliver_in_browser" ? "sending" : "idle");
  }

  // Send the validated inquiry from the browser when the server asks us to.
  useEffect(() => {
    if (state.status !== "deliver_in_browser") return;
    let cancelled = false;
    sendViaFormSubmit(state.to, state.values)
      .then(() => !cancelled && setDelivery("sent"))
      .catch((err) => {
        console.error("[contact] Inquiry delivery failed:", err);
        if (!cancelled) setDelivery("failed");
      });
    return () => {
      cancelled = true;
    };
  }, [state]);

  const succeeded = state.status === "success" || delivery === "sent";
  const failed = state.status === "error" || delivery === "failed";
  const firstName = values.name.trim().split(" ")[0] ?? "";

  // Move focus to the first invalid field, or to the status message.
  useEffect(() => {
    if (focusTarget === 0) return;
    const first = contactFields.find((f) => errors[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusTarget]);

  useEffect(() => {
    if (succeeded || failed) statusRef.current?.focus();
  }, [succeeded, failed]);

  const update =
    (field: ContactField) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const trimmed = Object.fromEntries(
      Object.entries(values).map(([k, v]) => [k, v.trim()]),
    ) as ContactValues;
    const found = validateContact(trimmed);
    if (Object.keys(found).length > 0) {
      e.preventDefault();
      setErrors(found);
      setFocusTarget((n) => n + 1);
    }
  };

  const describedBy = (f: ContactField, hasHint = false) =>
    errors[f] ? `${f}-error` : hasHint ? `${f}-hint` : undefined;

  if (succeeded) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="glass flex flex-col items-center rounded-[var(--radius-card)] px-6 py-16 text-center focus:outline-none sm:px-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper text-canvas">
          <Icon name="check" className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h2 className="mt-8 text-3xl sm:text-4xl">
          Thank you{firstName ? `, ${firstName}` : ""} — your message has been sent.
        </h2>
        <p className="mt-3 max-w-md text-muted">
          We&apos;ve received your inquiry and will reply to the email address you provided. If it&apos;s
          urgent, you can also reach us at{" "}
          <a className="text-paper underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <div className="mt-10 w-full max-w-md border-t border-line pt-8">
          <p className="text-sm text-muted">While you wait, follow along or say hi on Instagram.</p>
          <InstagramButtons className="mt-4 justify-center" />
        </div>
      </div>
    );
  }

  const fallback = failed;
  const messageLength = values.message.trim().length;

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      aria-describedby="form-required-note"
      className="glass rounded-[var(--radius-card)] p-6 sm:p-10"
    >
      {fallback && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-2xl border border-paper/25 bg-paper/[0.06] p-5 focus:outline-none"
        >
          <p className="font-medium text-paper">We couldn&apos;t send your message just now.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Sorry about that. Please email us instead — the button below opens your email app with
            everything you&apos;ve written already filled in — and we&apos;ll get back to you.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={mailtoFor(values)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-canvas hover:bg-white"
            >
              <Icon name="mail" className="h-4 w-4" />
              Email your inquiry
            </a>
            <span className="text-sm text-muted">
              or write to{" "}
              <a href={`mailto:${site.email}`} className="block text-paper hover:underline sm:inline">
                {site.email}
              </a>
            </span>
          </div>
          <p className="mt-5 border-t border-paper/15 pt-4 text-sm text-muted">
            You can also reach us on Instagram:
          </p>
          <InstagramButtons className="mt-3" />
        </div>
      )}

      <p id="form-required-note" className="mb-6 text-sm text-faint">
        Fields marked <span className="text-paper">*</span> are required.
      </p>

      {/* Honeypot for bots — hidden from people and assistive technology. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_url">Leave this field empty</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={limits.name}
            required
            className="field"
            value={values.name}
            onChange={update("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
          />
        </Field>

        <Field id="business" label="Business name" error={errors.business}>
          <input
            id="business"
            name="business"
            type="text"
            autoComplete="organization"
            maxLength={limits.business}
            required
            className="field"
            value={values.business}
            onChange={update("business")}
            aria-invalid={!!errors.business}
            aria-describedby={describedBy("business")}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={limits.email}
            required
            className="field"
            value={values.email}
            onChange={update("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
          />
        </Field>

        <Field
          id="website"
          label="Website or social media"
          optional
          error={errors.website}
          hint="A link to your current site, Instagram, Facebook, etc."
        >
          <input
            id="website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            maxLength={limits.website}
            placeholder="e.g. instagram.com/yourbusiness"
            className="field"
            value={values.website}
            onChange={update("website")}
            aria-invalid={!!errors.website}
            aria-describedby={describedBy("website", true)}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field id="interest" label="Service interest" error={errors.interest}>
            <div className="relative">
              <select
                id="interest"
                name="interest"
                required
                className="field appearance-none pr-11"
                value={values.interest}
                onChange={update("interest")}
                aria-invalid={!!errors.interest}
                aria-describedby={describedBy("interest")}
              >
                <option value="" disabled>
                  Choose a service…
                </option>
                {serviceInterests.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 20 20"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field
            id="message"
            label="Short project description"
            error={errors.message}
            hint={
              <span className="flex justify-between gap-4">
                <span>What does your business do, and what would you like help with?</span>
                <span aria-hidden="true" className="tabular-nums">
                  {messageLength}/{limits.message}
                </span>
              </span>
            }
          >
            <textarea
              id="message"
              name="message"
              rows={6}
              maxLength={limits.message}
              required
              className="field resize-y"
              value={values.message}
              onChange={update("message")}
              aria-invalid={!!errors.message}
              aria-describedby={describedBy("message", true)}
            />
          </Field>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-faint sm:max-w-xs">
          We only use your details to reply to this inquiry. No spam, ever.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-paper pl-6 pr-2 font-medium text-canvas transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-canvas/30 border-t-canvas"
                aria-hidden="true"
              />
              Sending…
            </>
          ) : (
            <>
              Send Inquiry
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-canvas text-paper transition-transform duration-300 group-hover:-rotate-45">
                <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </>
          )}
        </button>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {pending ? "Sending your inquiry…" : ""}
      </p>
    </form>
  );
}
