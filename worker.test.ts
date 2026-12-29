import test from 'node:test';
import assert from 'node:assert/strict';
import worker, {D1DatabaseBinding, D1PreparedStatement, WorkerEnv} from './worker';
import {CloudflareEmailMessage} from './src/contact-email';

interface MockSubscriberRow {
  id: string;
  email: string;
  source_path: string;
  status: string;
  created_at: string;
  updated_at: string;
}

function createMockD1(): {db: D1DatabaseBinding; rows: Map<string, MockSubscriberRow>} {
  const rows = new Map<string, MockSubscriberRow>();

  const db: D1DatabaseBinding = {
    prepare(query: string): D1PreparedStatement {
      let boundValues: unknown[] = [];
      const stmt: D1PreparedStatement = {
        bind(...values: unknown[]) {
          boundValues = values;
          return stmt;
        },
        async run() {
          if (query.includes('INSERT INTO newsletter_subscribers')) {
            const [id, email, sourcePath, createdAt, updatedAt] = boundValues as string[];
            const key = email.toLowerCase();
            if (rows.has(key)) {
              return {success: true, meta: {changes: 0}};
            }
            rows.set(key, {
              id,
              email: key,
              source_path: sourcePath,
              status: 'subscribed',
              created_at: createdAt,
              updated_at: updatedAt,
            });
            return {success: true, meta: {changes: 1}};
          }
          return {success: true, meta: {changes: 0}};
        },
        async first<T = Record<string, unknown>>() {
          if (query.includes('SELECT id, source_path, created_at FROM newsletter_subscribers')) {
            const [email] = boundValues as string[];
            const found = rows.get(email.toLowerCase());
            return (found ?? null) as T | null;
          }
          return null;
        },
      };
      return stmt;
    },
  };

  return {db, rows};
}

function createMockEnv(overrides?: Partial<WorkerEnv>): WorkerEnv {
  const {db} = createMockD1();
  return {
    ASSETS: {
      async fetch(input: Request | URL | string): Promise<Response> {
        const url =
          typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
        return new Response(`asset:${new URL(url).pathname}`, {status: 200});
      },
    },
    DB: db,
    EMAIL: {
      async send(): Promise<{messageId: string}> {
        return {messageId: 'cf_msg_123'};
      },
    },
    CONTACT_TO_EMAIL: 'developer@ylabz.com',
    CONTACT_FROM_EMAIL: 'contact@zoebrew.com',
    NEWSLETTER_TO_EMAIL: 'developer@ylabz.com',
    NEWSLETTER_FROM_EMAIL: 'contact@zoebrew.com',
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

test('POST /api/newsletter saves to D1 with page-source tracking, alerts developer@ylabz.com, and deduplicates repeat signups', async () => {
  const {db, rows} = createMockD1();
  const sentAlerts: CloudflareEmailMessage[] = [];
  const env = createMockEnv({
    DB: db,
    EMAIL: {
      async send(msg: CloudflareEmailMessage) {
        sentAlerts.push(msg);
        return {messageId: `cf_alert_${sentAlerts.length}`};
      },
    },
  });

  // First signup: persists row in D1 and triggers alert email
  const firstRes = await worker.fetch(
    new Request('https://zoebrew.com/api/newsletter', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({
        email: '  Sora.Chen@Example.COM ',
        sourcePath: '/menu/matcha',
        website: '',
      }),
    }),
    env,
  );
  assert.equal(firstRes.status, 201);
  const firstJson = (await firstRes.json()) as {
    ok: boolean;
    alreadySubscribed: boolean;
    alertSent: boolean;
    sourcePath: string;
    id: string;
  };
  assert.equal(firstJson.ok, true);
  assert.equal(firstJson.alreadySubscribed, false);
  assert.equal(firstJson.alertSent, true);
  assert.equal(firstJson.sourcePath, '/menu/matcha');
  assert.equal(rows.size, 1);
  assert.equal(rows.get('sora.chen@example.com')?.source_path, '/menu/matcha');
  assert.equal(sentAlerts.length, 1);
  assert.equal(sentAlerts[0].to, 'developer@ylabz.com');
  assert.ok(sentAlerts[0].html.includes('/menu/matcha'));
  assert.ok(sentAlerts[0].html.includes('sora.chen@example.com'));

  // Duplicate signup (different casing & page): deduplicated cleanly with 0 duplicate rows & 0 extra alerts
  const dupRes = await worker.fetch(
    new Request('https://zoebrew.com/api/newsletter', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({
        email: 'sora.chen@example.com',
        sourcePath: '/our-story/academy',
        website: '',
      }),
    }),
    env,
  );
  assert.equal(dupRes.status, 200);
  const dupJson = (await dupRes.json()) as {
    ok: boolean;
    alreadySubscribed: boolean;
    id: string;
    sourcePath: string;
  };
  assert.equal(dupJson.ok, true);
  assert.equal(dupJson.alreadySubscribed, true);
  assert.equal(dupJson.id, firstJson.id);
  assert.equal(dupJson.sourcePath, '/menu/matcha');
  assert.equal(rows.size, 1);
  assert.equal(sentAlerts.length, 1);
});

test('POST /api/newsletter absorbs honeypot bots, validates input/methods, and handles missing DB binding', async () => {
  const {db, rows} = createMockD1();
  let emailCalls = 0;
  const env = createMockEnv({
    DB: db,
    EMAIL: {
      async send() {
        emailCalls += 1;
        return {messageId: 'unused'};
      },
    },
  });

  const botRes = await worker.fetch(
    new Request('https://zoebrew.com/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({
        email: 'bot@spam.invalid',
        sourcePath: '/',
        website: 'http://spam.example',
      }),
    }),
    env,
  );
  assert.equal(botRes.status, 201);
  assert.equal(rows.size, 0);
  assert.equal(emailCalls, 0);

  const getRes = await worker.fetch(new Request('https://zoebrew.com/api/newsletter'), env);
  assert.equal(getRes.status, 405);
  assert.equal(getRes.headers.get('allow'), 'POST');

  const badEmailRes = await worker.fetch(
    new Request('https://zoebrew.com/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({email: 'not-valid'}),
    }),
    env,
  );
  assert.equal(badEmailRes.status, 400);

  const missingDbRes = await worker.fetch(
    new Request('https://zoebrew.com/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({email: 'guest@example.com', sourcePath: '/'}),
    }),
    createMockEnv({DB: undefined}),
  );
  assert.equal(missingDbRes.status, 503);
});

test('POST /api/newsletter auto-creates newsletter_subscribers table on a fresh D1 database', async () => {
  let tableCreated = false;
  const rows = new Map<string, MockSubscriberRow>();

  const freshDb: D1DatabaseBinding = {
    prepare(query: string): D1PreparedStatement {
      let boundValues: unknown[] = [];
      const stmt: D1PreparedStatement = {
        bind(...values: unknown[]) {
          boundValues = values;
          return stmt;
        },
        async run() {
          if (query.includes('CREATE TABLE IF NOT EXISTS newsletter_subscribers')) {
            tableCreated = true;
            return {success: true, meta: {changes: 0}};
          }
          if (query.includes('CREATE INDEX IF NOT EXISTS')) {
            return {success: true, meta: {changes: 0}};
          }
          if (query.includes('INSERT INTO newsletter_subscribers')) {
            if (!tableCreated) {
              throw new Error('D1_ERROR: no such table: newsletter_subscribers');
            }
            const [id, email, sourcePath, createdAt, updatedAt] = boundValues as string[];
            rows.set(email.toLowerCase(), {
              id,
              email: email.toLowerCase(),
              source_path: sourcePath,
              status: 'subscribed',
              created_at: createdAt,
              updated_at: updatedAt,
            });
            return {success: true, meta: {changes: 1}};
          }
          return {success: true, meta: {changes: 0}};
        },
        async first() {
          return null;
        },
      };
      return stmt;
    },
  };

  const res = await worker.fetch(
    new Request('https://zoebrew.com/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({email: 'fresh@zoebrew.com', sourcePath: '/technology'}),
    }),
    createMockEnv({DB: freshDb}),
  );

  assert.equal(res.status, 201);
  assert.equal(tableCreated, true);
  assert.equal(rows.size, 1);
  assert.equal(rows.get('fresh@zoebrew.com')?.source_path, '/technology');
});
