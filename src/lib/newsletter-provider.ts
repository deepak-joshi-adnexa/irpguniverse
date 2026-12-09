import { z } from 'zod';

export async function forwardConfirmedSubscriber(email: string) {
  const key = process.env.NEWSLETTER_API_KEY;
  if (!key) return;
  const listId = z.coerce.number().int().positive().parse(process.env.NEWSLETTER_LIST_ID);
  const result = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'api-key': key },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
    signal: AbortSignal.timeout(5000),
  });
  if (!result.ok) throw new Error('Newsletter provider unavailable');
}
