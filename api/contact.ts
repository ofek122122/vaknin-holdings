// POST /api/contact — receives the "Plan your next step" form and emails it.
//
// Settings (Vercel → Project → Settings → Environment Variables):
//   CONTACT_TO_EMAIL     where inquiries are delivered (required)
//   GMAIL_USER           Gmail address that sends the email      ┐ option A (free)
//   GMAIL_APP_PASSWORD   16-character Google "App password"      ┘
//   RESEND_API_KEY       Resend API key                          ┐ option B
//   RESEND_FROM          e.g. "Vaknin Holdings <hello@yourdomain>" ┘ (needs a verified domain)
//
// With only CONTACT_TO_EMAIL set, inquiries go through FormSubmit (formsubmit.co):
// free, no account and no password. The first submission sends a one-time
// "Activate form" email to that address; once it is clicked, delivery starts.
// The address stays server-side and never appears in the page.
//
// Without CONTACT_TO_EMAIL the endpoint answers 503 and the form tells the
// visitor plainly that nothing was sent.

import nodemailer from "nodemailer";
import { html, subject, text, type Inquiry } from "./_email.js";

const LIMITS = { name: 120, email: 200, phone: 40, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Light per-instance rate limit: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.company, 100)) return json(200, { ok: true });

  const inquiry: Inquiry = {
    name: clean(body.name, LIMITS.name),
    email: clean(body.email, LIMITS.email),
    phone: clean(body.phone, LIMITS.phone),
    message: clean(body.message, LIMITS.message),
  };
  if (inquiry.name.length < 2 || !EMAIL_RE.test(inquiry.email) || inquiry.phone.replace(/\D/g, "").length < 7) {
    return json(422, { ok: false, error: "invalid_fields" });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return json(429, { ok: false, error: "too_many_requests" });

  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!to) {
    return json(503, { ok: false, error: "not_configured" });
  }

  const site = (request.headers.get("host") ?? "vaknin-holdings.vercel.app").replace(/^www\./, "");
  const when =
    new Date().toLocaleString("en-US", {
      timeZone: "America/New_York",
      dateStyle: "full",
      timeStyle: "short",
    }) + " (New York time)";

  const message = {
    to,
    replyTo: `${inquiry.name.replace(/["<>]/g, "")} <${inquiry.email}>`,
    subject: subject(inquiry),
    text: text(inquiry, when, site),
    html: html(inquiry, when, site),
  };

  try {
    if (gmailUser && gmailPass) {
      const transport = nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass },
      });
      await transport.sendMail({ ...message, from: `"Vaknin Holdings Website" <${gmailUser}>` });
    } else if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || "Vaknin Holdings Website <onboarding@resend.dev>",
          to: [message.to],
          reply_to: message.replyTo,
          subject: message.subject,
          text: message.text,
          html: message.html,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    } else {
      const origin = `https://${site}`;
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", Origin: origin, Referer: `${origin}/` },
        body: JSON.stringify({
          Name: inquiry.name,
          email: inquiry.email,
          Phone: inquiry.phone,
          Message: inquiry.message || "(no message)",
          Received: when,
          _subject: message.subject,
          _replyto: inquiry.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const out = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (!res.ok || String(out.success) !== "true") throw new Error(`FormSubmit ${res.status}: ${out.message ?? ""}`);
    }
  } catch (err) {
    console.error("contact: send failed", err);
    return json(502, { ok: false, error: "send_failed" });
  }

  return json(200, { ok: true });
}
