import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildNewsletterAlertEmail,
  normalizeSourcePath,
  validateNewsletterPayload,
} from './newsletter';

test('normalizeSourcePath sanitizes paths, strips unsafe schemes, and collapses protocol-relative prefixes', () => {
  assert.equal(normalizeSourcePath('/menu/matcha'), '/menu/matcha');
  assert.equal(normalizeSourcePath('menu/coffee'), '/menu/coffee');
  assert.equal(normalizeSourcePath('//evil.example/phish'), '/evil.example/phish');
  assert.equal(normalizeSourcePath('javascript:alert(1)'), '/');
  assert.equal(normalizeSourcePath('https://zoebrew.com/our-story/blog/matcha'), '/our-story/blog/matcha');
  assert.equal(normalizeSourcePath('/menu/boba\r\nBcc:evil@x.test'), '/menu/bobaBcc:evil@x.test');
  assert.equal(normalizeSourcePath(null), '/');
});

test('validateNewsletterPayload normalizes email case, validates syntax, and tracks page source', () => {
  const valid = validateNewsletterPayload({
    email: '  Elena.Vance@Example.COM ',
    sourcePath: '/our-story/academy',
    website: '',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.subscription.email, 'elena.vance@example.com');
    assert.equal(valid.subscription.sourcePath, '/our-story/academy');
    assert.equal(valid.subscription.isHoneypot, false);
    assert.ok(valid.subscription.id.startsWith('zbn_'));
  }

  const badEmail = validateNewsletterPayload({email: 'not-an-email', sourcePath: '/'});
  assert.equal(badEmail.ok, false);
  if (!badEmail.ok) {
    assert.equal(badEmail.status, 400);
  }

  const headerInjection = validateNewsletterPayload({email: 'a@b.com\r\nBcc:x@y.com'});
  assert.equal(headerInjection.ok, false);

  const bot = validateNewsletterPayload({
    email: 'bot@spam.invalid',
    sourcePath: '/',
    website: 'https://spam.example',
  });
  assert.equal(bot.ok, true);
  if (bot.ok) {
    assert.equal(bot.subscription.isHoneypot, true);
  }
});

test('buildNewsletterAlertEmail targets developer@ylabz.com and escapes HTML safely', () => {
  const email = buildNewsletterAlertEmail(
    {
      id: 'zbn_test123',
      email: 'sipper@example.com',
      sourcePath: '/menu/<script>alert(1)</script>',
      subscribedAt: '2026-12-27T22:00:00.000Z',
      isHoneypot: false,
    },
    {toEmail: 'developer@ylabz.com', fromEmail: 'contact@zoebrew.com'},
  );

  assert.equal(email.to, 'developer@ylabz.com');
  assert.deepEqual(email.from, {email: 'contact@zoebrew.com', name: 'ZoeBrew — Join The Brew'});
  assert.equal(email.replyTo, 'sipper@example.com');
  assert.ok(email.subject.includes('sipper@example.com'));
  assert.equal(email.html.includes('<script>'), false);
  assert.equal(email.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
  assert.ok(email.text.includes('Page Source:   /menu/<script>alert(1)</script>'));
});
