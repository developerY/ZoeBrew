export type ContactSubjectKey = 'customer' | 'business' | 'partnership' | 'other';

export interface ValidatedContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: ContactSubjectKey;
  subjectLabel: string;
  message: string;
  receivedAt: string;
  isHoneypot: boolean;
}

export type ContactValidationResult =
  | {ok: true; submission: ValidatedContactSubmission}
  | {ok: false; status: number; error: string};

export interface CloudflareEmailAddress {
  email: string;
  name?: string;
}

export interface CloudflareEmailMessage {
  to: string | CloudflareEmailAddress | (string | CloudflareEmailAddress)[];
  from: string | CloudflareEmailAddress;
  replyTo?: string | CloudflareEmailAddress;
  subject: string;
  text: string;
  html: string;
}

export const MAX_CONTACT_BODY_BYTES = 100 * 1024;
export const DEFAULT_CONTACT_TO = 'developer@ylabz.com';
export const DEFAULT_CONTACT_FROM = 'contact@zoebrew.com';

const EMAIL_PATTERN = /^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/;
const CONTROL_CHAR_PATTERN = /[\r\n\0]/g;

const VALID_SUBJECTS = new Set<ContactSubjectKey>(['customer', 'business', 'partnership', 'other']);
const SUBJECT_LABELS: Record<ContactSubjectKey, string> = {
  customer: 'Customer Question',
  business: 'Business Inquiry',
  partnership: 'Partnership Opportunity',
  other: 'General Inquiry',
};

export function sanitizeHeaderText(value: string): string {
  return value.replace(CONTROL_CHAR_PATTERN, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeDisplayName(value: string): string {
  return sanitizeHeaderText(value).replace(/["<>\\]/g, '').trim();
}

export function extractEmailAddress(input: string, fallback: string): string {
  const cleaned = sanitizeHeaderText(input);
  const bracketMatch = /<([^<>\s@]+@[^<>\s@]+\.[^<>\s@]+)>/.exec(cleaned);
  if (bracketMatch && EMAIL_PATTERN.test(bracketMatch[1])) {
    return bracketMatch[1];
  }
  if (EMAIL_PATTERN.test(cleaned)) {
    return cleaned;
  }
  return fallback;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function validateContactPayload(parsed: unknown): ContactValidationResult {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {ok: false, status: 400, error: 'Invalid request payload.'};
  }

  const body = parsed as Partial<
    Record<'name' | 'email' | 'subject' | 'message' | 'website', unknown>
  >;

  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  const nameRaw = typeof body.name === 'string' ? body.name : '';
  const emailRaw = typeof body.email === 'string' ? body.email.trim() : '';
  const subjectRaw = typeof body.subject === 'string' ? body.subject.trim() : 'customer';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  const name = sanitizeHeaderText(nameRaw);
  const subject: ContactSubjectKey = VALID_SUBJECTS.has(subjectRaw as ContactSubjectKey)
    ? (subjectRaw as ContactSubjectKey)
    : 'other';
  const subjectLabel = SUBJECT_LABELS[subject];

  const id = `zb_${Date.now().toString(36)}`;
  const receivedAt = new Date().toISOString();

  // Hidden honeypot trap: accept silently so bots do not trigger outbound emails.
  if (honeypot.length > 0) {
    return {
      ok: true,
      submission: {
        id,
        name: name || 'Guest',
        email: emailRaw,
        subject,
        subjectLabel,
        message,
        receivedAt,
        isHoneypot: true,
      },
    };
  }

  if (name.length < 2 || name.length > 120) {
    return {ok: false, status: 400, error: 'Please provide your name.'};
  }

  if (/[\r\n\0]/.test(emailRaw) || !EMAIL_PATTERN.test(emailRaw) || emailRaw.length > 180) {
    return {ok: false, status: 400, error: 'Please provide a valid email address.'};
  }

  if (message.length < 10 || message.length > 2000) {
    return {
      ok: false,
      status: 400,
      error: 'Please enter a message between 10 and 2000 characters.',
    };
  }

  return {
    ok: true,
    submission: {
      id,
      name,
      email: emailRaw,
      subject,
      subjectLabel,
      message,
      receivedAt,
      isHoneypot: false,
    },
  };
}

export function buildCloudflareEmailMessage(
  submission: ValidatedContactSubmission,
  options?: {toEmail?: string; fromEmail?: string},
): CloudflareEmailMessage {
  const toAddress = extractEmailAddress(options?.toEmail ?? '', DEFAULT_CONTACT_TO);
  const fromAddress = extractEmailAddress(options?.fromEmail ?? '', DEFAULT_CONTACT_FROM);
  const safeReplyName = sanitizeDisplayName(submission.name);
  const safeSubject = sanitizeHeaderText(
    `[ZoeBrew] ${submission.subjectLabel} from ${submission.name}`,
  );

  const text = [
    'New ZoeBrew Contact Inquiry',
    '===========================',
    `Reference ID: ${submission.id}`,
    `Received At:  ${submission.receivedAt}`,
    `Category:     ${submission.subjectLabel}`,
    `Name:         ${submission.name}`,
    `Email:        ${submission.email}`,
    '',
    'Message:',
    submission.message,
  ].join('\n');

  const safeNameHtml = escapeHtml(submission.name);
  const safeEmailHtml = escapeHtml(submission.email);
  const safeSubjectHtml = escapeHtml(submission.subjectLabel);
  const safeIdHtml = escapeHtml(submission.id);
  const safeTimeHtml = escapeHtml(submission.receivedAt);
  const safeMessageHtml = escapeHtml(submission.message).replaceAll('\n', '<br />');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#FEF9EE;color:#1D1C15;font-family:Georgia,serif;">
    <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #C1C8C2;border-radius:16px;overflow:hidden;">
      <div style="background:#012D1D;color:#FFFFFF;padding:20px 24px;">
        <div style="font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#C1ECD4;">ZoeBrew · Brewing Life.</div>
        <h1 style="margin:6px 0 0;font-size:22px;font-weight:600;">New ${safeSubjectHtml}</h1>
      </div>
      <div style="padding:24px;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;font-size:15px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:18px;font-size:14px;">
          <tr>
            <td style="padding:6px 0;color:#414844;width:120px;"><strong>From</strong></td>
            <td style="padding:6px 0;color:#1D1C15;">${safeNameHtml} &lt;${safeEmailHtml}&gt;</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#414844;"><strong>Category</strong></td>
            <td style="padding:6px 0;color:#1D1C15;">${safeSubjectHtml}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#414844;"><strong>Reference</strong></td>
            <td style="padding:6px 0;color:#1D1C15;">${safeIdHtml} · ${safeTimeHtml}</td>
          </tr>
        </table>
        <div style="padding:16px;background:#F8F3E8;border-radius:10px;border:1px solid #E7E2D7;color:#1D1C15;">
          ${safeMessageHtml}
        </div>
        <p style="margin:18px 0 0;font-size:12px;color:#414844;">
          Reply directly to this email to respond to ${safeNameHtml}.
        </p>
      </div>
    </div>
  </body>
</html>`;

  return {
    to: toAddress,
    from: {email: fromAddress, name: 'ZoeBrew Contact'},
    replyTo: safeReplyName ? {email: submission.email, name: safeReplyName} : submission.email,
    subject: safeSubject,
    text,
    html,
  };
}
