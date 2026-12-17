import type { APIContext } from 'astro';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const fixture = vi.hoisted(() => ({
  limit: vi.fn(), send: vi.fn(), insert: vi.fn(), query: vi.fn(), update: vi.fn(), mailConfigured: vi.fn(),
}));
vi.mock('../../src/lib/ratelimit', () => ({ withinLimit: fixture.limit }));
vi.mock('../../src/lib/mail', () => ({ sendMail: fixture.send, mailConfigured: fixture.mailConfigured }));
vi.mock('../../src/lib/db', () => ({ database: () => ({
  orm: {
    insert: () => ({ values: (...args: unknown[]) => ({
      then: (resolve: (value: unknown) => unknown, reject: (error: unknown) => unknown) =>
        Promise.resolve().then(() => fixture.insert(...args)).then(resolve, reject),
      onDuplicateKeyUpdate: fixture.insert,
    }) }),
    update: () => ({ set: () => ({ where: fixture.update }) }),
  },
  pool: { query: fixture.query },
}) }));

import { POST as contact } from '../../src/pages/api/contact';
import { POST as newsletter } from '../../src/pages/api/newsletter';
import { ALL as retiredAsk } from '../../src/pages/api/ask';
import { GET as health } from '../../src/pages/api/health';

function context(endpoint: string, data = {}) {
  const url = new URL('https://example.test/api/' + endpoint);
  return {
    request: new Request(url, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(data) }),
    clientAddress:'192.0.2.1', url, site:new URL('https://example.test'),
  } as APIContext;
}
const messages = () => ({ name:'Reader', email:'reader@example.test', topic:'General',
  game:'', message:'Test message', consent:true, renderedAt:Date.now()-5000 });
beforeEach(() => {
  vi.resetAllMocks();
  fixture.limit.mockResolvedValue(true);
  fixture.send.mockResolvedValue(undefined);
  fixture.mailConfigured.mockReturnValue(true);
  fixture.insert.mockResolvedValue(undefined);
  fixture.update.mockResolvedValue([{ affectedRows:1 }]);
  fixture.query.mockResolvedValue(undefined);
});
describe('contact route', () => {
  it('stores and delivers a valid message', async () => {
    expect((await contact(context('contact', messages()))).status).toBe(200);
    expect(fixture.send).toHaveBeenCalledOnce();
  });
  it('rejects a honeypot, limit and unavailable database', async () => {
    expect((await contact(context('contact', { ...messages(), website:'filled' }))).status).toBe(400);
    fixture.limit.mockResolvedValueOnce(false);
    expect((await contact(context('contact', messages()))).status).toBe(429);
    fixture.limit.mockRejectedValueOnce(new Error('db unavailable'));
    expect((await contact(context('contact', messages()))).status).toBe(503);
  });
});
describe('newsletter route', () => {
  const signup = { email:'reader@example.test', consent:true };
  it('queues a confirmation email for a valid signup', async () => {
    expect((await newsletter(context('newsletter', signup))).status).toBe(202);
    expect(fixture.send.mock.calls[0][2]).toContain('/api/newsletter?token=');
  });
  it('does not store an address when confirmation email is unconfigured', async () => {
    fixture.mailConfigured.mockReturnValueOnce(false);
    expect((await newsletter(context('newsletter', signup))).status).toBe(503);
    expect(fixture.insert).not.toHaveBeenCalled();
  });
  it('handles invalid input, a limit, and an unavailable database', async () => {
    expect((await newsletter(context('newsletter', {}))).status).toBe(400);
    fixture.limit.mockResolvedValueOnce(false);
    expect((await newsletter(context('newsletter', signup))).status).toBe(429);
    fixture.limit.mockRejectedValueOnce(new Error('db unavailable'));
    expect((await newsletter(context('newsletter', signup))).status).toBe(503);
  });
});
describe('retired endpoint and health route', () => {
  it('returns Gone for the retired assistant', async () => {
    expect((await retiredAsk(context('ask', { question: 'Where should I start?' }))).status).toBe(410);
    expect(fixture.limit).not.toHaveBeenCalled();
  });
  it('reports an unavailable database', async () => {
    fixture.query.mockRejectedValueOnce(new Error('db unavailable'));
    expect((await health(context('health'))).status).toBe(503);
    expect((await health(context('health'))).status).toBe(200);
  });
});
