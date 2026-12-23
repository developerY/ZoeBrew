import test from 'node:test';
import assert from 'node:assert/strict';
import worker, {WorkerEnv} from './worker';
import {CloudflareEmailMessage} from './src/contact-email';

function createMockEnv(overrides?: Partial<WorkerEnv>): WorkerEnv {
  return {
    ASSETS: {
      async fetch(input: Request | URL | string): Promise<Response> {
        const url =
          typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
        return new Response(`asset:${new URL(url).pathname}`, {status: 200});
      },
    },
    EMAIL: {
      async send(): Promise<{messageId: string}> {
        return {messageId: 'cf_msg_123'};
      },
    },
    CONTACT_TO_EMAIL: 'developer@ylabz.com',
    CONTACT_FROM_EMAIL: 'contact@zoebrew.com',
    ...overrides,
  };
}

test('POST /api/contact sends sanitized structured email via Cloudflare Email Service env.EMAIL.send()', async () => {
  let sentMessage: CloudflareEmailMessage | null = null;
  const env = createMockEnv({
    EMAIL: {
      async send(message: CloudflareEmailMessage): Promise<{messageId: string}> {
        sentMessage = message;
        return {messageId: 'cf_msg_live_987'};
      },
    },
  });

  const req = new Request('https://zoebrew.com/api/contact', {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: JSON.stringify({
      name: 'Maya Lin\r\nBcc: attacker@evil.test',
      email: 'maya@example.com',
      subject: 'partnership',
      message: 'We would love <script>alert(1)</script> ZoeBrew at our opening.',
      website: '',
    }),
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 201);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');

  assert.ok(sentMessage);
  const msg = sentMessage as CloudflareEmailMessage;
  assert.equal(msg.to, 'developer@ylabz.com');
  assert.deepEqual(msg.from, {email: 'contact@zoebrew.com', name: 'ZoeBrew Contact'});
  assert.deepEqual(msg.replyTo, {
    email: 'maya@example.com',
    name: 'Maya Lin Bcc: attacker@evil.test',
  });
  assert.equal(msg.subject.includes('\r'), false);
  assert.equal(msg.subject.includes('\n'), false);
  assert.equal(msg.html.includes('<script>'), false);
  assert.equal(msg.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
  assert.ok(msg.text.includes('Partnership Opportunity'));

  const data = (await res.json()) as {
    ok: boolean;
    id: string;
    messageId: string;
    receivedAt: string;
    message: string;
  };
  assert.equal(data.ok, true);
  assert.ok(data.id.startsWith('zb_'));
  assert.equal(data.messageId, 'cf_msg_live_987');
  assert.ok(data.message.includes('partnership opportunity'));
});

test('POST /api/contact silently absorbs honeypot bot submissions without calling env.EMAIL.send()', async () => {
  let sendCalled = false;
  const env = createMockEnv({
    EMAIL: {
      async send(): Promise<{messageId: string}> {
        sendCalled = true;
        return {messageId: 'should_not_run'};
      },
    },
  });

  const req = new Request('https://zoebrew.com/api/contact', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Bot',
      email: 'bot@spam.invalid',
      subject: 'other',
      message: 'Buy spam links now please!',
      website: 'https://spam.example',
    }),
  });

  const res = await worker.fetch(req, env);
  assert.equal(res.status, 201);
  assert.equal(sendCalled, false);
});

test('POST /api/contact returns 503 when EMAIL binding is missing and 502 on delivery error', async () => {
  const validBody = JSON.stringify({
    name: 'Maya Lin',
    email: 'maya@example.com',
    subject: 'customer',
    message: 'When will the flagship café open this summer?',
  });

  const missingBindingRes = await worker.fetch(
    new Request('https://zoebrew.com/api/contact', {method: 'POST', body: validBody}),
    createMockEnv({EMAIL: undefined}),
  );
  assert.equal(missingBindingRes.status, 503);

  const failingEnv = createMockEnv({
    EMAIL: {
      async send(): Promise<void> {
        throw new Error('E_RECIPIENT_NOT_ALLOWED');
      },
    },
  });
  const deliveryErrRes = await worker.fetch(
    new Request('https://zoebrew.com/api/contact', {method: 'POST', body: validBody}),
    failingEnv,
  );
  assert.equal(deliveryErrRes.status, 502);
});

test('POST /api/contact rejects invalid inputs, malformed JSON, and oversized payloads', async () => {
  const env = createMockEnv();

  const badEmail = new Request('https://zoebrew.com/api/contact', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Maya',
      email: 'not-an-email',
      subject: 'customer',
      message: 'This message is long enough.',
    }),
  });
  assert.equal((await worker.fetch(badEmail, env)).status, 400);

  const badJson = new Request('https://zoebrew.com/api/contact', {
    method: 'POST',
    body: '{broken',
  });
  assert.equal((await worker.fetch(badJson, env)).status, 400);

  const oversized = new Request('https://zoebrew.com/api/contact', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Maya',
      email: 'maya@example.com',
      subject: 'customer',
      message: 'x'.repeat(110 * 1024),
    }),
  });
  assert.equal((await worker.fetch(oversized, env)).status, 413);
});

test('Worker enforces HTTP method on /api/contact, 404s unknown /api/*, and delegates pages to ASSETS', async () => {
  const env = createMockEnv();

  const getContact = await worker.fetch(new Request('https://zoebrew.com/api/contact'), env);
  assert.equal(getContact.status, 405);
  assert.equal(getContact.headers.get('allow'), 'POST');

  const unknownApi = await worker.fetch(new Request('https://zoebrew.com/api/unknown'), env);
  assert.equal(unknownApi.status, 404);

  const menuPage = await worker.fetch(new Request('https://zoebrew.com/menu'), env);
  assert.equal(menuPage.status, 200);
  assert.equal(await menuPage.text(), 'asset:/menu');
});
