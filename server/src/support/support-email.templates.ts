import type { SupportTicket } from '../db/schema.js';

const colors = {
  paper: '#f7f5ef',
  white: '#fffefa',
  olive: '#263421',
  ink: '#232c20',
  muted: '#50584c',
  moss: '#516847',
  pale: '#e7ebdf',
  line: '#dadfd2',
} as const;

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatUsPhone(national: string) {
  return `+1 (${national.slice(0, 3)}) ${national.slice(3, 6)}-${national.slice(6)}`;
}

function formatSubmittedAt(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/New_York',
  }).format(date);
}

function shell(opts: {
  preview: string;
  title: string;
  eyebrow: string;
  bodyHtml: string;
}) {
  const preview = escapeHtml(opts.preview);
  const title = escapeHtml(opts.title);
  const eyebrow = escapeHtml(opts.eyebrow);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:${colors.paper};color:${colors.ink};font-family:Georgia,'Times New Roman',serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preview}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.paper};padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:${colors.white};border:1px solid ${colors.line};">
          <tr>
            <td style="padding:28px 28px 12px 28px;border-bottom:1px solid ${colors.line};background:${colors.olive};">
              <img src="cid:greenery-logo" alt="Greenery" width="56" height="82" style="display:block;width:56px;height:auto;margin:0 0 16px 0;" />
              <p style="margin:0 0 6px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#c6d6b7;">${eyebrow}</p>
              <h1 style="margin:0;font-size:28px;line-height:1.2;font-weight:normal;color:${colors.white};">${title}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              ${opts.bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;border-top:1px solid ${colors.line};background:${colors.pale};">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:${colors.muted};">
                Greenery Productions Inc. · Orlando, FL
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function detailRow(label: string, valueHtml: string) {
  return `<tr>
  <td style="padding:10px 0;border-bottom:1px solid ${colors.line};font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.04em;text-transform:uppercase;color:${colors.muted};width:120px;vertical-align:top;">${escapeHtml(label)}</td>
  <td style="padding:10px 0;border-bottom:1px solid ${colors.line};font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.45;color:${colors.ink};vertical-align:top;">${valueHtml}</td>
</tr>`;
}

export function teamTicketPlain(ticket: SupportTicket) {
  const phone = formatUsPhone(ticket.phone);
  return [
    `New support ticket #${ticket.id}`,
    '',
    `Name: ${ticket.name}`,
    `Email: ${ticket.email}`,
    `Phone: ${phone}`,
    `Country: ${ticket.country}`,
    `Subject: ${ticket.subject}`,
    '',
    'Message:',
    ticket.message,
    '',
    `Submitted at: ${formatSubmittedAt(ticket.createdAt)} ET`,
  ].join('\n');
}

export function teamTicketHtml(ticket: SupportTicket) {
  const phone = formatUsPhone(ticket.phone);
  const email = escapeHtml(ticket.email);
  const bodyHtml = `
    <p style="margin:0 0 20px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:${colors.muted};">
      A visitor submitted a support request from the Greenery landing page.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px 0;">
      ${detailRow('Ticket', `<strong style="color:${colors.moss};">#${ticket.id}</strong>`)}
      ${detailRow('Name', escapeHtml(ticket.name))}
      ${detailRow('Email', `<a href="mailto:${email}" style="color:${colors.moss};text-decoration:none;">${email}</a>`)}
      ${detailRow('Phone', escapeHtml(phone))}
      ${detailRow('Country', escapeHtml(ticket.country))}
      ${detailRow('Subject', escapeHtml(ticket.subject))}
      ${detailRow('Submitted', escapeHtml(`${formatSubmittedAt(ticket.createdAt)} ET`))}
    </table>
    <p style="margin:0 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.04em;text-transform:uppercase;color:${colors.muted};">Message</p>
    <div style="padding:16px 18px;background:${colors.pale};border-left:3px solid ${colors.moss};font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${colors.ink};white-space:pre-wrap;">${escapeHtml(ticket.message)}</div>
    <p style="margin:22px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:${colors.muted};">
      Reply to this email to respond directly to the visitor.
    </p>`;

  return shell({
    preview: `Support ticket #${ticket.id}: ${ticket.subject}`,
    eyebrow: 'Support desk',
    title: `Ticket #${ticket.id}`,
    bodyHtml,
  });
}

export function visitorConfirmPlain(ticket: SupportTicket) {
  return [
    `Hi ${ticket.name},`,
    '',
    `Thanks for contacting Greenery. We received your support request #${ticket.id}.`,
    '',
    `Subject: ${ticket.subject}`,
    '',
    'Our team has been notified and will get back to you as soon as possible.',
    '',
    'Greenery Support Team',
  ].join('\n');
}

export function visitorConfirmHtml(ticket: SupportTicket) {
  const bodyHtml = `
    <p style="margin:0 0 16px 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:${colors.ink};">
      Hi ${escapeHtml(ticket.name)},
    </p>
    <p style="margin:0 0 20px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:${colors.muted};">
      Thanks for contacting Greenery. We received your support request and our team has been notified.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px 0;">
      ${detailRow('Ticket', `<strong style="color:${colors.moss};">#${ticket.id}</strong>`)}
      ${detailRow('Subject', escapeHtml(ticket.subject))}
    </table>
    <p style="margin:22px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:${colors.ink};">
      We will get back to you as soon as possible.
    </p>
    <p style="margin:18px 0 0 0;font-family:Georgia,'Times New Roman',serif;font-size:16px;color:${colors.olive};">
      Greenery Support Team
    </p>`;

  return shell({
    preview: `We received your support request #${ticket.id}`,
    eyebrow: 'Greenery support',
    title: 'Request received',
    bodyHtml,
  });
}
