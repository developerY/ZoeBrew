import {
  CloudflareEmailMessage,
  DEFAULT_CONTACT_FROM,
  DEFAULT_CONTACT_TO,
  MAX_CONTACT_BODY_BYTES,
  buildCloudflareEmailMessage,
  validateContactPayload,
} from './src/contact-email';

interface AssetFetcher {
  fetch(input: Request | URL | string): Promise<Response>;
}

export interface SendEmailBinding {
  send(message: CloudflareEmailMessage): Promise<{messageId?: string} | void>;
}

export interface WorkerEnv {
  ASSETS: AssetFetcher;
  EMAIL?: SendEmailBinding;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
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

const worker = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContactRequest(request, env);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ok: false, error: 'Not found.'}, 404);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
