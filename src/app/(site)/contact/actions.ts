"use server";

import { site } from "@/lib/site";
import {
  interestLabel,
  readContactForm,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/lib/contact";

/**
 * Contact form submission — every valid inquiry is emailed to the business.
 *
 * The server always validates the inquiry first. Then:
 *   1. If RESEND_API_KEY is set, the server emails it through Resend
 *      (https://resend.com) — best deliverability, optional visitor confirmation.
 *   2. Otherwise it returns `deliver_in_browser` and the visitor's browser sends
 *      it through FormSubmit (https://formsubmit.co) — free, no account or key.
 *      FormSubmit blocks server-to-server requests, so this step can't run here.
 *      See src/lib/formsubmit.ts (including the one-time activation step).
 *
 * Secrets stay on the server and are never sent to the browser.
 *
 * Environment variables (all optional — see .env.example and README.md):
 *   CONTACT_TO_EMAIL          – inbox for inquiries. Defaults to site.email.
 *   RESEND_API_KEY            – switch delivery to Resend.
 *   CONTACT_FROM_EMAIL        – Resend sender. Defaults to onboarding@resend.dev,
 *                               which only delivers to your Resend account's email.
 *   CONTACT_SEND_CONFIRMATION – "true" also emails the visitor a short reply
 *                               (Resend only; needs a verified domain).
 *
 * If delivery fails, the visitor is told plainly and offered email/Instagram
 * instead. The form never claims a message was sent when it wasn't.
 */

const DEFAULT_FROM = "KTech Studio <onboarding@resend.dev>";

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend responded ${res.status}: ${detail.slice(0, 500)}`);
  }
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function buildEmail(v: ContactValues) {
  const rows: [string, string][] = [
    ["Name", v.name],
    ["Business", v.business],
    ["Email", v.email],
    ["Website / social", v.website || "—"],
    ["Service interest", interestLabel(v.interest)],
  ];

  const text = [
    "New project inquiry from the KTech Studio website",
    "",
    ...rows.map(([k, val]) => `${k}: ${val}`),
    "",
    "Project description:",
    v.message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0B1730;max-width:600px">
      <h2 style="margin:0 0 16px">New project inquiry</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, val]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#475569;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0">${escapeHtml(val)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">Project description</h3>
      <p style="white-space:pre-wrap;margin:0;line-height:1.5">${escapeHtml(v.message)}</p>
    </div>`;

  return { text, html };
}

async function deliverWithResend(apiKey: string, to: string[], subject: string, values: ContactValues) {
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;
  const { text, html } = buildEmail(values);

  // The inquiry itself must succeed.
  await sendEmail(apiKey, { from, to, reply_to: values.email, subject, text, html });

  // Optional confirmation to the visitor. A failure here doesn't affect the inquiry.
  if (process.env.CONTACT_SEND_CONFIRMATION === "true") {
    try {
      await sendEmail(apiKey, {
        from,
        to: [values.email],
        reply_to: to[0],
        subject: `We received your inquiry — ${site.name}`,
        ...buildConfirmation(values),
      });
    } catch (err) {
      console.error("[contact] Confirmation email failed (inquiry was still delivered):", err);
    }
  }
}

function buildConfirmation(v: ContactValues) {
  const first = v.name.split(" ")[0] || "there";
  const text = [
    `Hi ${first},`,
    "",
    `Thanks for contacting ${site.name}! We've received your inquiry about ${interestLabel(v.interest)} and will reply soon with next steps.`,
    "",
    `In the meantime, you can follow us on Instagram: ${site.instagram}`,
    "",
    `— ${site.name}`,
    site.tagline,
  ].join("\n");
  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0A0A0A;max-width:560px;line-height:1.55">
      <p>Hi ${escapeHtml(first)},</p>
      <p>Thanks for contacting ${site.name}! We've received your inquiry about <strong>${escapeHtml(interestLabel(v.interest))}</strong> and will reply soon with next steps.</p>
      <p>In the meantime, you can <a href="${site.instagram}" style="color:#0A0A0A">follow us on Instagram</a>.</p>
      <p style="margin-top:28px">— ${site.name}<br><span style="color:#6F6F6C">${site.tagline}</span></p>
    </div>`;
  return { text, html };
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  const trap = formData.get("company_url");
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success", name: "" };
  }

  const values = readContactForm(formData);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  const to = (process.env.CONTACT_TO_EMAIL || site.email)
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const subject = `New inquiry: ${values.business} — ${interestLabel(values.interest)}`;
  const apiKey = process.env.RESEND_API_KEY;

  // Without a Resend key, the browser delivers the inquiry via FormSubmit
  // (FormSubmit blocks server-to-server requests). See src/lib/formsubmit.ts.
  if (!apiKey) {
    return { status: "deliver_in_browser", values, to };
  }

  try {
    await deliverWithResend(apiKey, to, subject, values);
  } catch (err) {
    console.error("[contact] Inquiry delivery failed:", err);
    return { status: "error", values };
  }

  return { status: "success", name: values.name.split(" ")[0] ?? "" };
}
