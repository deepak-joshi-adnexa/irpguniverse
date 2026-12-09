import { createHash, randomBytes } from 'node:crypto';
import type { APIRoute } from 'astro';
import { and, eq, isNull } from 'drizzle-orm';
import { newsletterSchema } from '../../lib/schemas';
import { input, response } from '../../lib/http';
import { database } from '../../lib/db';
import { newsletterSignups } from '../../lib/db-schema';
import { mailConfigured, sendMail } from '../../lib/mail';
import { withinLimit } from '../../lib/ratelimit';
import { forwardConfirmedSubscriber } from '../../lib/newsletter-provider';
export const prerender = false;
const hash = (token: string) => createHash('sha256').update(token).digest('hex');

export const POST: APIRoute = async ({ request, clientAddress, site }) => {
  const parsed = newsletterSchema.safeParse(await input(request));
  if (!parsed.success) return response({ ok: false, error: 'Enter a valid email and confirm consent.' }, 400);
  if (!mailConfigured()) return response({ ok: false, error: 'Newsletter sign-up opens when confirmation email is available.' }, 503);
  const { email } = parsed.data;
  const token = randomBytes(32).toString('hex');
  const storedToken = hash(token);
  try {
    if (!(await withinLimit('newsletter', clientAddress, 8, 3600000))) return response({ ok: false, error: 'Please try again later.' }, 429);
    const { orm } = database();
    await orm.insert(newsletterSignups).values({ email, token: storedToken }).onDuplicateKeyUpdate({ set: { email } });
    const updated = await orm.update(newsletterSignups).set({ token: storedToken })
      .where(and(eq(newsletterSignups.email, email), isNull(newsletterSignups.confirmed)));
    if (!updated[0].affectedRows) return response({ ok: true }, 202);
    const url = new URL('/api/newsletter', site || process.env.SITE_URL);
    url.searchParams.set('token', token);
    await sendMail(email, 'Confirm your IRPGUniverse subscription', 'Confirm your subscription: ' + url.href);
    return response({ ok: true }, 202);
  } catch { return response({ ok: false, error: 'Sign-up is temporarily unavailable.' }, 503); }
};

export const GET: APIRoute = async ({ url }) => {
  const token = url.searchParams.get('token') || '';
  if (!/^[a-f0-9]{64}$/.test(token)) return response({ ok: false, error: 'Invalid confirmation link.' }, 400);
  try {
    const { orm } = database();
    const [subscriber] = await orm.select({ email: newsletterSignups.email }).from(newsletterSignups)
      .where(and(eq(newsletterSignups.token, hash(token)), isNull(newsletterSignups.confirmed))).limit(1);
    if (!subscriber) return response({ ok: false, error: 'This confirmation link has expired or was already used.' }, 404);
    await forwardConfirmedSubscriber(subscriber.email);
    const updated = await orm.update(newsletterSignups).set({ confirmed: new Date() })
      .where(and(eq(newsletterSignups.token, hash(token)), isNull(newsletterSignups.confirmed)));
    if (!updated[0].affectedRows) return response({ ok: false, error: 'This confirmation link has expired or was already used.' }, 404);
    return response({ ok: true, message: 'Subscription confirmed.' });
  } catch { return response({ ok: false, error: 'Confirmation is temporarily unavailable.' }, 503); }
};
