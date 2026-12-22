import test from 'node:test';
import assert from 'node:assert/strict';
import worker, {WorkerEnv} from './worker';

function createMockEnv(): WorkerEnv {
  return {
    ASSETS: {
      async fetch(input: Request | URL | string): Promise<Response> {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
        return new Response(`asset:${new URL(url).pathname}`, {status: 200});
      },
    },
  };
}

test('POST /api/contact accepts valid inquiry and returns 201 JSON', async () => {
  const req = new Request('https://zoebrew.com/api/contact', {
    method: 'POST',
    headers: {'content-type': 'application/json'},
    body: JSON.stringify({
      name: 'Maya Lin',
      email: 'maya@example.com',
      subject: 'partnership',
      message: 'We would love to feature ZoeBrew at our coastal opening.',
    }),
  });

  const res = await worker.fetch(req, createMockEnv());
  assert.equal(res.status, 201);
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');

  const data = (await res.json()) as {ok: boolean; id: string; receivedAt: string; message: string};
  assert.equal(data.ok, true);
  assert.ok(data.id.startsWith('zb_'));
  assert.ok(data.message.includes('Maya Lin'));
  assert.ok(data.message.includes('partnership opportunity'));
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
