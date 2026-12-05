"use server";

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
 * Delivery uses Resend's email API (https://resend.com) via a plain fetch call,
 * so no extra dependency is needed. All secrets stay on the server — they are
 * read from environment variables and never sent to the browser.
 *
 * Required environment variables (see .env.example and README.md):
 *   RESEND_API_KEY      – server-only API key from Resend
 *   CONTACT_TO_EMAIL    – inbox that receives inquiries
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "KTech Studio <hello@yourdomain.com>"
 *
 * If they are missing, the action returns `not_configured` and the form tells
 * the visitor honestly that online submissions aren't connected yet, offering
 * a direct email link instead. It never claims a message was sent when it wasn't.
 */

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
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.warn(
      "[contact] Inquiry NOT delivered: RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL must be set. See README.md → Contact form setup.",
    );
    return { status: "not_configured", values };
  }

  const { text, html } = buildEmail(values);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: values.email,
        subject: `New inquiry: ${values.business} — ${interestLabel(values.interest)}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[contact] Resend responded ${res.status}: ${detail.slice(0, 500)}`);
      return { status: "error", values };
    }
  } catch (err) {
    console.error("[contact] Failed to reach Resend:", err);
    return { status: "error", values };
  }

  return { status: "success", name: values.name.split(" ")[0] ?? "" };
}
