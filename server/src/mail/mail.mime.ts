function isAscii(value: string) {
  return /^[\x20-\x7E]*$/.test(value);
}

function encodeHeaderValue(value: string) {
  if (isAscii(value)) return value;
  return `=?UTF-8?B?${Buffer.from(value, 'utf8').toString('base64')}?=`;
}

export function formatFromHeader(email: string, displayName?: string) {
  const name = displayName?.trim();
  if (!name) return email;
  if (isAscii(name)) {
    const escaped = name.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    return `"${escaped}" <${email}>`;
  }
  return `${encodeHeaderValue(name)} <${email}>`;
}

function quotedPrintableSafe(text: string) {
  // Keep UTF-8 body with 8bit when possible; for multipart parts use base64 for reliability.
  return Buffer.from(text, 'utf8').toString('base64');
}

/** RFC 822 MIME that Graph accepts (base64-wrapped) on sendMail. */
export function buildMimeMessage(opts: {
  fromEmail: string;
  fromName: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  inlineImages?: Array<{ cid: string; contentType: string; data: Buffer }>;
}) {
  const headers = [
    `From: ${formatFromHeader(opts.fromEmail, opts.fromName)}`,
    `To: ${opts.to}`,
    ...(opts.replyTo ? [`Reply-To: ${opts.replyTo}`] : []),
    `Subject: ${encodeHeaderValue(opts.subject)}`,
    'MIME-Version: 1.0',
  ];

  if (!opts.html) {
    return [
      ...headers,
      'Content-Type: text/plain; charset="UTF-8"',
      'Content-Transfer-Encoding: base64',
      '',
      quotedPrintableSafe(opts.text),
    ].join('\r\n');
  }

  const altBoundary = `alt_${Date.now().toString(36)}`;
  const relatedBoundary = `rel_${Date.now().toString(36)}`;
  const images = opts.inlineImages ?? [];

  const alternative = [
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    quotedPrintableSafe(opts.text),
    `--${altBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    quotedPrintableSafe(opts.html),
    `--${altBoundary}--`,
  ].join('\r\n');

  if (images.length === 0) {
    return [
      ...headers,
      `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
      '',
      alternative,
    ].join('\r\n');
  }

  const relatedParts = [
    `--${relatedBoundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    '',
    alternative,
  ];

  for (const image of images) {
    relatedParts.push(
      `--${relatedBoundary}`,
      `Content-Type: ${image.contentType}`,
      'Content-Transfer-Encoding: base64',
      `Content-ID: <${image.cid}>`,
      'Content-Disposition: inline',
      '',
      image.data.toString('base64'),
    );
  }
  relatedParts.push(`--${relatedBoundary}--`);

  return [
    ...headers,
    `Content-Type: multipart/related; boundary="${relatedBoundary}"`,
    '',
    relatedParts.join('\r\n'),
  ].join('\r\n');
}
