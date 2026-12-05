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
 * Contact form submission.
 *
 * Every valid inquiry is emailed to the business through Resend's email API
 * (https://resend.com) using a plain fetch call — no extra dependency. Secrets
 * stay on the server: they are read from environment variables and never sent
 * to the browser.
 *
 * Environment variables (see .env.example and README.md):
 *   RESEND_API_KEY            – required. Server-only API key from Resend.
 *   CONTACT_TO_EMAIL          – optional. Inbox(es) for inquiries, comma-separated.
 *                               Defaults to the business email in src/lib/site.ts.
 *   CONTACT_FROM_EMAIL        – optional. Sender address. Defaults to Resend's test
 *                               sender (onboarding@resend.dev), which only delivers
 *                               to the email your Resend account was created with.
 *                               Set it to an address on your own verified domain.
 *   CONTACT_SEND_CONFIRMATION – optional. "true" also emails the visitor a short
 *                               "we got your message" reply. Needs a verified domain.
 *
 * Without RESEND_API_KEY the action returns `not_configured` and the form tells
 * the visitor honestly that their message wasn't sent, offering email and
 * Instagram instead. It never claims a message was sent when it wasn't.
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

function buildConfirmation(v: ContactValues) {
  const first = v.name.split(" ")[0] || "there";
  const text = [
    `Hi ${first},`,
    "",
    `Thanks for contacting ${site.name}! We've received your inquiry about ${interestLabel(v.interest)} and will reply soon with next steps.`,
    "",
    `In the meantime, you can follow us or send us a DM on Instagram: ${site.instagram}`,
    "",
    `— ${site.name}`,
    site.tagline,
  ].join("\n");
  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0A0A0A;max-width:560px;line-height:1.55">
      <p>Hi ${escapeHtml(first)},</p>
      <p>Thanks for contacting ${site.name}! We've received your inquiry about <strong>${escapeHtml(interestLabel(v.interest))}</strong> and will reply soon with next steps.</p>
      <p>In the meantime, you can <a href="${site.instagram}" style="color:#0A0A0A">follow us or send us a DM on Instagram</a>.</p>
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

  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL || site.email)
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  if (!apiKey) {
    console.warn("[contact] Inquiry NOT delivered: RESEND_API_KEY is not set. See README.md → Contact form setup.");
    return { status: "not_configured", values };
  }

  // 1. The inquiry itself, to the business. This one must succeed.
  const { text, html } = buildEmail(values);
  try {
    await sendEmail(apiKey, {
      from,
      to,
      reply_to: values.email,
      subject: `New inquiry: ${values.business} — ${interestLabel(values.interest)}`,
      text,
      html,
    });
  } catch (err) {
    console.error("[contact] Inquiry email failed:", err);
    return { status: "error", values };
  }

  // 2. Optional confirmation to the visitor. A failure here doesn't affect the inquiry.
  if (process.env.CONTACT_SEND_CONFIRMATION === "true") {
    const confirmation = buildConfirmation(values);
    try {
      await sendEmail(apiKey, {
        from,
        to: [values.email],
        reply_to: to[0],
        subject: `We received your inquiry — ${site.name}`,
        ...confirmation,
      });
    } catch (err) {
      console.error("[contact] Confirmation email failed (inquiry was still delivered):", err);
    }
  }

  return { status: "success", name: values.name.split(" ")[0] ?? "" };
}
