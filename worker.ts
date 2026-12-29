import {
  CloudflareEmailMessage,
  DEFAULT_CONTACT_FROM,
  DEFAULT_CONTACT_TO,
  MAX_CONTACT_BODY_BYTES,
  buildCloudflareEmailMessage,
  validateContactPayload,
} from './src/contact-email';
import {
  DEFAULT_NEWSLETTER_FROM,
  DEFAULT_NEWSLETTER_TO,
  MAX_NEWSLETTER_BODY_BYTES,
  buildNewsletterAlertEmail,
  validateNewsletterPayload,
} from './src/newsletter';

interface AssetFetcher {
  fetch(input: Request | URL | string): Promise<Response>;
}

export interface SendEmailBinding {
  send(message: CloudflareEmailMessage): Promise<{messageId?: string} | void>;
}

export interface D1RunResult {
  success?: boolean;
  meta?: {
    changes?: number;
  };
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(columnName?: string): Promise<T | null>;
  run(): Promise<D1RunResult>;
}

export interface D1DatabaseBinding {
  prepare(query: string): D1PreparedStatement;
}

export interface WorkerEnv {
  ASSETS: AssetFetcher;
  DB?: D1DatabaseBinding;
  EMAIL?: SendEmailBinding;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  NEWSLETTER_TO_EMAIL?: string;
  NEWSLETTER_FROM_EMAIL?: string;
}

function jsonResponse(body: unknown, status: number, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...extraHeaders,
    },
  });
}

export async function handleContactRequest(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      {ok: false, error: 'Method not allowed.'},
      405,
      {allow: 'POST'},
    );
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_CONTACT_BODY_BYTES) {
      return jsonResponse({ok: false, error: 'Request payload is too large.'}, 413);
    }
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_CONTACT_BODY_BYTES) {
    return jsonResponse({ok: false, error: 'Request payload is too large.'}, 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ok: false, error: 'Invalid JSON request body.'}, 400);
  }

  const validation = validateContactPayload(parsed);
  if (!validation.ok) {
    return jsonResponse({ok: false, error: validation.error}, validation.status);
  }

  const {submission} = validation;

  if (submission.isHoneypot) {
    return jsonResponse(
      {
        ok: true,
        id: submission.id,
        receivedAt: submission.receivedAt,
        message: 'Thank you for reaching out. Your message has been received.',
      },
      201,
    );
  }

  const toEmail = (env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_TO).trim() || DEFAULT_CONTACT_TO;
  const fromEmail = (env.CONTACT_FROM_EMAIL || DEFAULT_CONTACT_FROM).trim() || DEFAULT_CONTACT_FROM;

  if (!env.EMAIL || typeof env.EMAIL.send !== 'function') {
    return jsonResponse(
      {
        ok: false,
        error: `Cloudflare Email Service is not configured yet. Please email ${toEmail} directly.`,
      },
      503,
    );
  }

  const emailMessage = buildCloudflareEmailMessage(submission, {toEmail, fromEmail});

  let messageId: string | undefined;
  try {
    const result = await env.EMAIL.send(emailMessage);
    if (result && typeof result === 'object' && typeof result.messageId === 'string') {
      messageId = result.messageId;
    }
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: 'We could not deliver your message right now. Please try again in a moment.',
      },
      502,
    );
  }

  return jsonResponse(
    {
      ok: true,
      id: submission.id,
      ...(messageId ? {messageId} : {}),
      receivedAt: submission.receivedAt,
      message: `Thank you, ${submission.name}. Your ${submission.subjectLabel.toLowerCase()} has been sent to our team.`,
    },
    201,
  );
}

export async function handleNewsletterRequest(
  request: Request,
  env: WorkerEnv,
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      {ok: false, error: 'Method not allowed.'},
      405,
      {allow: 'POST'},
    );
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_NEWSLETTER_BODY_BYTES) {
      return jsonResponse({ok: false, error: 'Request payload is too large.'}, 413);
    }
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_NEWSLETTER_BODY_BYTES) {
    return jsonResponse({ok: false, error: 'Request payload is too large.'}, 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ok: false, error: 'Invalid JSON request body.'}, 400);
  }

  const validation = validateNewsletterPayload(parsed);
  if (!validation.ok) {
    return jsonResponse({ok: false, error: validation.error}, validation.status);
  }

  const {subscription} = validation;

  if (subscription.isHoneypot) {
    return jsonResponse(
      {
        ok: true,
        id: subscription.id,
        alreadySubscribed: false,
        sourcePath: subscription.sourcePath,
        subscribedAt: subscription.subscribedAt,
        message: 'Welcome to The Brew! You are on the list for seasonal releases and house updates.',
      },
      201,
    );
  }

  if (!env.DB || typeof env.DB.prepare !== 'function') {
    return jsonResponse(
      {
        ok: false,
        error: 'Newsletter storage is not configured yet. Please check back shortly.',
      },
      503,
    );
  }

  const runInsert = () =>
    env.DB!.prepare(
      `INSERT INTO newsletter_subscribers (id, email, source_path, status, created_at, updated_at)
       VALUES (?, ?, ?, 'subscribed', ?, ?)
       ON CONFLICT(email) DO NOTHING`,
    )
      .bind(
        subscription.id,
        subscription.email,
        subscription.sourcePath,
        subscription.subscribedAt,
        subscription.subscribedAt,
      )
      .run();

  let inserted = false;
  try {
    let insertResult: D1RunResult;
    try {
      insertResult = await runInsert();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!/no such table/i.test(msg)) {
        throw err;
      }
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
          id TEXT PRIMARY KEY NOT NULL,
          email TEXT NOT NULL UNIQUE COLLATE NOCASE,
          source_path TEXT NOT NULL DEFAULT '/',
          status TEXT NOT NULL DEFAULT 'subscribed',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )`,
      ).run();
      await env.DB.prepare(
        `CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_created_at
         ON newsletter_subscribers (created_at DESC)`,
      ).run();
      await env.DB.prepare(
        `CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_source_path
         ON newsletter_subscribers (source_path)`,
      ).run();
      insertResult = await runInsert();
    }

    inserted = (insertResult.meta?.changes ?? 0) > 0;
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: 'We could not save your subscription right now. Please try again in a moment.',
      },
      500,
    );
  }

  if (!inserted) {
    const existing = await env.DB.prepare(
      `SELECT id, source_path, created_at FROM newsletter_subscribers WHERE email = ? LIMIT 1`,
    )
      .bind(subscription.email)
      .first<{id?: string; source_path?: string; created_at?: string}>()
      .catch(() => null);

    return jsonResponse(
      {
        ok: true,
        id: existing?.id ?? subscription.id,
        alreadySubscribed: true,
        sourcePath: existing?.source_path ?? subscription.sourcePath,
        subscribedAt: existing?.created_at ?? subscription.subscribedAt,
        message: "You're already part of The Brew! We'll keep you posted on seasonal pours and launches.",
      },
      200,
    );
  }

  let alertSent = false;
  if (env.EMAIL && typeof env.EMAIL.send === 'function') {
    const toEmail =
      (env.NEWSLETTER_TO_EMAIL || env.CONTACT_TO_EMAIL || DEFAULT_NEWSLETTER_TO).trim() ||
      DEFAULT_NEWSLETTER_TO;
    const fromEmail =
      (env.NEWSLETTER_FROM_EMAIL || env.CONTACT_FROM_EMAIL || DEFAULT_NEWSLETTER_FROM).trim() ||
      DEFAULT_NEWSLETTER_FROM;

    const alertMessage = buildNewsletterAlertEmail(subscription, {toEmail, fromEmail});
    try {
      await env.EMAIL.send(alertMessage);
      alertSent = true;
    } catch {
      alertSent = false;
    }
  }

  return jsonResponse(
    {
      ok: true,
      id: subscription.id,
      alreadySubscribed: false,
      alertSent,
      sourcePath: subscription.sourcePath,
      subscribedAt: subscription.subscribedAt,
      message: 'Welcome to The Brew! Watch your inbox for seasonal releases, house recipes, and café launches.',
    },
    201,
  );
}

const worker = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContactRequest(request, env);
    }

    if (url.pathname === '/api/newsletter') {
      return handleNewsletterRequest(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ok: false, error: 'Not found.'}, 404);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
