interface AssetFetcher {
  fetch(input: Request | URL | string): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetFetcher;
}

const MAX_BODY_BYTES = 100 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_SUBJECTS = new Set(['customer', 'business', 'partnership', 'other']);
const SUBJECT_LABELS: Record<string, string> = {
  customer: 'Customer Question',
  business: 'Business Inquiry',
  partnership: 'Partnership Opportunity',
  other: 'General Inquiry',
};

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

async function handleContactRequest(request: Request): Promise<Response> {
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
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      return jsonResponse({ok: false, error: 'Request payload is too large.'}, 413);
    }
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ok: false, error: 'Request payload is too large.'}, 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ok: false, error: 'Invalid JSON request body.'}, 400);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return jsonResponse({ok: false, error: 'Invalid request payload.'}, 400);
  }

  const body = parsed as Partial<Record<'name' | 'email' | 'subject' | 'message', unknown>>;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subjectRaw = typeof body.subject === 'string' ? body.subject.trim() : 'customer';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ok: false, error: 'Please provide your name.'}, 400);
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 180) {
    return jsonResponse({ok: false, error: 'Please provide a valid email address.'}, 400);
  }

  if (message.length < 10 || message.length > 2000) {
    return jsonResponse(
      {ok: false, error: 'Please enter a message between 10 and 2000 characters.'},
      400,
    );
  }

  const subject = VALID_SUBJECTS.has(subjectRaw) ? subjectRaw : 'other';
  const id = `zb_${Date.now().toString(36)}`;
  const receivedAt = new Date().toISOString();
  const subjectLabel = SUBJECT_LABELS[subject] ?? 'General Inquiry';

  return jsonResponse(
    {
      ok: true,
      id,
      receivedAt,
      message: `Thank you, ${name}. Your ${subjectLabel.toLowerCase()} has been received and saved for our team.`,
    },
    201,
  );
}

const worker = {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContactRequest(request);
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ok: false, error: 'Not found.'}, 404);
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
