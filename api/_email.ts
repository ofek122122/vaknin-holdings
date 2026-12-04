// Branded HTML email for a new contact-form inquiry.
// Email-safe markup: tables + inline styles, web-safe fonts, 600px wide.

export type Inquiry = { name: string; email: string; phone: string; message: string };

const C = {
  page: "#efe8da",
  card: "#faf7f1",
  pine: "#16241d",
  night: "#0d1612",
  gold: "#b8955a",
  goldSoft: "#d9c29a",
  ink: "#1b1e1a",
  mute: "#6f6a5f",
  line: "#e2d8c4",
};
const serif = "Georgia, 'Times New Roman', serif";
const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

export function subject(i: Inquiry) {
  return `New inquiry from ${i.name} — Vaknin Holdings website`;
}

export function text(i: Inquiry, when: string, site: string) {
  return [
    "New inquiry from the Vaknin Holdings website",
    when,
    "",
    `Name:    ${i.name}`,
    `Email:   ${i.email}`,
    `Phone:   ${i.phone}`,
    "",
    "Message:",
    i.message || "(no message)",
    "",
    `Reply to this email to answer ${i.name} directly.`,
    `Sent from the contact form on ${site}`,
  ].join("\n");
}

export function html(i: Inquiry, when: string, site: string) {
  const first = esc(i.name.split(/\s+/)[0] || i.name);
  const tel = i.phone.replace(/[^\d+]/g, "");
  const replyHref = `mailto:${encodeURIComponent(i.email)}?subject=${encodeURIComponent("Re: your inquiry — Vaknin Holdings")}`;
  const message = i.message.trim()
    ? esc(i.message.trim()).replace(/\r?\n/g, "<br>")
    : `<span style="color:${C.mute};font-style:italic;">No message was added.</span>`;

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid ${C.line};">
        <div style="font-family:${sans};font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${C.mute};">${label}</div>
        <div style="font-family:${serif};font-size:19px;line-height:1.4;color:${C.ink};padding-top:6px;">${value}</div>
      </td>
    </tr>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(subject(i))}</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(i.name)} · ${esc(i.phone)} — ${esc(i.message.slice(0, 90))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page};">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.card};">

        <!-- header -->
        <tr>
          <td style="background:${C.pine};padding:34px 40px 28px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td style="border:1px solid ${C.gold};width:44px;height:44px;text-align:center;vertical-align:middle;font-family:${serif};font-size:24px;color:${C.goldSoft};">V</td>
              <td style="padding-left:14px;">
                <div style="font-family:${serif};font-size:24px;font-weight:bold;letter-spacing:5px;color:${C.card};">VAKNIN</div>
                <div style="font-family:${sans};font-size:10px;font-weight:700;letter-spacing:6px;color:${C.gold};padding-top:3px;">HOLDINGS</div>
              </td>
            </tr></table>
          </td>
        </tr>
        <tr><td style="height:3px;background:${C.gold};font-size:0;line-height:0;">&nbsp;</td></tr>

        <!-- title -->
        <tr>
          <td style="padding:40px 40px 8px;">
            <div style="font-family:${sans};font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${C.gold};">New inquiry · Website</div>
            <h1 style="margin:14px 0 0;font-family:${serif};font-size:34px;line-height:1.15;font-weight:bold;color:${C.night};">${esc(i.name)} <span style="color:${C.gold};font-style:italic;">wants to take the next step.</span></h1>
            <div style="font-family:${sans};font-size:14px;color:${C.mute};padding-top:12px;">${esc(when)}</div>
          </td>
        </tr>

        <!-- details -->
        <tr>
          <td style="padding:20px 40px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${C.line};">
              ${row("Full name", esc(i.name))}
              ${row("Email", `<a href="mailto:${esc(i.email)}" style="color:${C.ink};text-decoration:underline;text-decoration-color:${C.gold};">${esc(i.email)}</a>`)}
              ${row("Phone", `<a href="tel:${esc(tel)}" style="color:${C.ink};text-decoration:none;">${esc(i.phone)}</a>`)}
            </table>
          </td>
        </tr>

        <!-- message -->
        <tr>
          <td style="padding:28px 40px 0;">
            <div style="font-family:${sans};font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${C.mute};padding-bottom:10px;">How can we help?</div>
            <div style="background:#f2ecdf;border-left:3px solid ${C.gold};padding:18px 22px;font-family:${serif};font-size:18px;line-height:1.6;color:${C.ink};">${message}</div>
          </td>
        </tr>

        <!-- actions -->
        <tr>
          <td style="padding:32px 40px 8px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
              <td style="background:${C.gold};">
                <a href="${replyHref}" style="display:inline-block;padding:15px 26px;font-family:${sans};font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${C.night};text-decoration:none;">Reply to ${first} &rarr;</a>
              </td>
              ${
                tel
                  ? `<td style="width:12px;">&nbsp;</td>
              <td style="border:1px solid ${C.night};">
                <a href="tel:${esc(tel)}" style="display:inline-block;padding:14px 26px;font-family:${sans};font-size:12px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${C.night};text-decoration:none;">Call</a>
              </td>`
                  : ""
              }
            </tr></table>
            <div style="font-family:${sans};font-size:13px;color:${C.mute};padding-top:16px;">Tip: simply hit “Reply” in your inbox — it goes straight to ${first}.</div>
          </td>
        </tr>

        <!-- footer -->
        <tr>
          <td style="padding:36px 40px 34px;">
            <div style="border-top:1px solid ${C.line};padding-top:20px;font-family:${sans};font-size:12px;line-height:1.6;color:${C.mute};">
              Sent from the contact form on <a href="https://${esc(site)}" style="color:${C.mute};">${esc(site)}</a><br>
              Vaknin Holdings · A place for your dream
            </div>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
