import { expect, test } from '@playwright/test';
import { randomUUID } from 'node:crypto';

test.skip(!process.env.DATABASE_URL || !process.env.CI, 'Requires the isolated CI MySQL and Mailpit fixtures');

test('contact and double opt-in newsletter work against MySQL and SMTP', async ({ request }) => {
  const health = await request.get('/api/health');
  expect(await health.json()).toMatchObject({ ok: true, db: 'up' });
  const email = 'reader-' + randomUUID() + '@example.test';
  const contact = await request.post('/api/contact', { data: {
    name: 'Test reader', email, topic: 'Correction', message: 'A test correction for the isolated fixture.',
    consent: true, renderedAt: Date.now() - 5000,
  } });
  expect(await contact.json()).toMatchObject({ ok: true, delivered: true });
  const signup = await request.post('/api/newsletter', { data: { email, consent: true } });
  expect(signup.status()).toBe(202);
  const message = await request.get('http://127.0.0.1:8025/api/v1/message/latest');
  const body = await message.json();
  const token = body.Text?.match(/token=([a-f0-9]{64})/)?.[1];
  expect(token).toBeTruthy();
  const confirm = await request.get('/api/newsletter?token=' + token);
  expect(await confirm.json()).toMatchObject({ ok: true });
  expect((await request.get('/api/newsletter?token=' + token)).status()).toBe(404);
});
