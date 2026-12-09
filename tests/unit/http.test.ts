import { expect, it } from 'vitest';
import { input } from '../../src/lib/http';

it('accepts valid JSON with a charset', async () => {
  const request = new Request('https://example.test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: '{"name":"AdNexa"}',
  });
  expect(await input(request)).toEqual({ name: 'AdNexa' });
});

it('caps a streamed request by bytes without waiting for the end', async () => {
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) { controller.enqueue(new TextEncoder().encode('★'.repeat(6000))); },
    cancel() { cancelled = true; },
  });
  const request = new Request('https://example.test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    duplex: 'half',
  } as RequestInit);
  expect(await input(request)).toBeNull();
  expect(cancelled).toBe(true);
});
