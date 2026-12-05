import { interestLabel, type ContactValues } from "./contact";

/**
 * Sends an inquiry to FormSubmit (https://formsubmit.co) from the visitor's
 * browser. FormSubmit is free and needs no account or API key; it emails each
 * submission to `to`.
 *
 * It must run in the browser: FormSubmit sits behind a bot check that blocks
 * server-to-server requests.
 *
 * The very first submission makes FormSubmit email a one-time "Activate Form"
 * link to the inbox. Until that's clicked, submissions are held (up to 30 days)
 * and delivered after activation — so the visitor's inquiry is not lost, and
 * we treat that response as a success.
 */
export async function sendViaFormSubmit(to: string[], v: ContactValues): Promise<"sent" | "held-for-activation"> {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to[0])}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      Name: v.name,
      Business: v.business,
      email: v.email,
      "Website / social": v.website || "—",
      "Service interest": interestLabel(v.interest),
      "Project description": v.message,
      _subject: `New inquiry: ${v.business} — ${interestLabel(v.interest)}`,
      _replyto: v.email,
      ...(to.length > 1 ? { _cc: to.slice(1).join(",") } : {}),
      _template: "table",
      _captcha: "false",
      _url: window.location.href,
    }),
  });

  let data: { success?: string | boolean; message?: string } = {};
  try {
    data = await res.json();
  } catch {
    // Non-JSON response — treated as a failure below.
  }

  if (/activat/i.test(data.message ?? "")) return "held-for-activation";
  if (res.ok && (data.success === true || data.success === "true")) return "sent";
  throw new Error(`FormSubmit responded ${res.status}: ${data.message ?? "no message"}`);
}
