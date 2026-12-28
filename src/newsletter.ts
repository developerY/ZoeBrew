import {
  CloudflareEmailMessage,
  DEFAULT_CONTACT_FROM,
  DEFAULT_CONTACT_TO,
  escapeHtml,
  extractEmailAddress,
  sanitizeHeaderText,
} from './contact-email';

export interface ValidatedNewsletterSubscription {
  id: string;
  email: string;
  sourcePath: string;
  subscribedAt: string;
  isHoneypot: boolean;
}

export type NewsletterValidationResult =
  | {ok: true; subscription: ValidatedNewsletterSubscription}
  | {ok: false; status: number; error: string};

export const MAX_NEWSLETTER_BODY_BYTES = 16 * 1024;
export const DEFAULT_NEWSLETTER_TO = DEFAULT_CONTACT_TO;
export const DEFAULT_NEWSLETTER_FROM = DEFAULT_CONTACT_FROM;

const EMAIL_PATTERN = /^[^\s@\r\n]+@[^\s@\r\n]+\.[^\s@\r\n]+$/;
const CONTROL_CHAR_PATTERN = /[\r\n\0]/g;

/**
 * Normalizes a page source path from the client into a safe relative pathname
 * (always starting with `/`, stripped of control characters and bounded in length).
 */
export function normalizeSourcePath(raw: unknown): string {
  if (typeof raw !== 'string') {
    return '/';
  }
  const cleaned = raw.replace(CONTROL_CHAR_PATTERN, '').trim();
  if (!cleaned) {
    return '/';
  }

  // Reject absolute schemes (e.g. http:, javascript:, data:) by parsing or anchoring to `/`
  let candidate = cleaned;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate)) {
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        candidate = `${parsed.pathname}${parsed.search}`;
      } else {
        return '/';
      }
    } catch {
      return '/';
    }
  }

  if (!candidate.startsWith('/')) {
    candidate = `/${candidate}`;
  }

  // Collapse leading multiple slashes to prevent protocol-relative ambiguity (//evil.com)
  candidate = candidate.replace(/^\/+/, '/');
  return candidate.slice(0, 240);
}

export function validateNewsletterPayload(parsed: unknown): NewsletterValidationResult {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {ok: false, status: 400, error: 'Invalid request payload.'};
  }

  const body = parsed as Partial<Record<'email' | 'sourcePath' | 'website', unknown>>;

  const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
  const emailRaw = typeof body.email === 'string' ? body.email.trim() : '';
  const sourcePath = normalizeSourcePath(body.sourcePath);

  const id = `zbn_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const subscribedAt = new Date().toISOString();

  // Hidden honeypot trap: accept silently so bots do not write to D1 or trigger alert emails.
  if (honeypot.length > 0) {
    return {
      ok: true,
      subscription: {
        id,
        email: emailRaw.toLowerCase(),
        sourcePath,
        subscribedAt,
        isHoneypot: true,
      },
    };
  }

  if (/[\r\n\0]/.test(emailRaw) || !EMAIL_PATTERN.test(emailRaw) || emailRaw.length > 180) {
    return {ok: false, status: 400, error: 'Please enter a valid email address.'};
  }

  const normalizedEmail = emailRaw.toLowerCase();

  return {
    ok: true,
    subscription: {
      id,
      email: normalizedEmail,
      sourcePath,
      subscribedAt,
      isHoneypot: false,
    },
  };
}

export function buildNewsletterAlertEmail(
  subscription: ValidatedNewsletterSubscription,
  options?: {toEmail?: string; fromEmail?: string},
): CloudflareEmailMessage {
  const toAddress = extractEmailAddress(options?.toEmail ?? '', DEFAULT_NEWSLETTER_TO);
  const fromAddress = extractEmailAddress(options?.fromEmail ?? '', DEFAULT_NEWSLETTER_FROM);
  const safeSubject = sanitizeHeaderText(
    `[ZoeBrew] New "Join The Brew" Subscriber: ${subscription.email}`,
  );

  const text = [
    'New ZoeBrew Newsletter Subscriber',
    '=================================',
    `Subscriber ID: ${subscription.id}`,
    `Email:         ${subscription.email}`,
    `Page Source:   ${subscription.sourcePath}`,
    `Subscribed At: ${subscription.subscribedAt}`,
    '',
    'Saved to Cloudflare D1 (newsletter_subscribers).',
  ].join('\n');

  const safeEmailHtml = escapeHtml(subscription.email);
  const safeSourceHtml = escapeHtml(subscription.sourcePath);
  const safeIdHtml = escapeHtml(subscription.id);
  const safeTimeHtml = escapeHtml(subscription.subscribedAt);

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#FEF9EE;color:#1D1C15;font-family:Georgia,serif;">
    <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #C1C8C2;border-radius:16px;overflow:hidden;">
      <div style="background:#012D1D;color:#FFFFFF;padding:20px 24px;">
        <div style="font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#C1ECD4;">ZoeBrew · Join The Brew</div>
        <h1 style="margin:6px 0 0;font-size:21px;font-weight:600;">New Newsletter Subscriber</h1>
      </div>
      <div style="padding:24px;font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;font-size:15px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:7px 0;color:#414844;width:130px;"><strong>Email</strong></td>
            <td style="padding:7px 0;color:#1D1C15;">${safeEmailHtml}</td>
          </tr>
          <tr>
            <td style="padding:7px 0;color:#414844;"><strong>Page Source</strong></td>
            <td style="padding:7px 0;color:#1D1C15;">${safeSourceHtml}</td>
          </tr>
          <tr>
            <td style="padding:7px 0;color:#414844;"><strong>Subscriber ID</strong></td>
            <td style="padding:7px 0;color:#1D1C15;">${safeIdHtml}</td>
          </tr>
          <tr>
            <td style="padding:7px 0;color:#414844;"><strong>Subscribed At</strong></td>
            <td style="padding:7px 0;color:#1D1C15;">${safeTimeHtml}</td>
          </tr>
        </table>
        <p style="margin:18px 0 0;padding-top:14px;border-top:1px solid #E7E2D7;font-size:12px;color:#414844;">
          Automatically deduplicated and recorded in Cloudflare D1 (<code>newsletter_subscribers</code>).
        </p>
      </div>
    </div>
  </body>
</html>`;

  return {
    to: toAddress,
    from: {email: fromAddress, name: 'ZoeBrew — Join The Brew'},
    replyTo: subscription.email,
    subject: safeSubject,
    text,
    html,
  };
}
