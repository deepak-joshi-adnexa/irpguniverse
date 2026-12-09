import { randomUUID } from 'node:crypto';
import type { APIRoute } from 'astro';
import { contactSchema } from '../../lib/schemas';
import { input, response } from '../../lib/http';
import { database } from '../../lib/db';
import { contactMessages } from '../../lib/db-schema';
import { withinLimit } from '../../lib/ratelimit';
import { sendMail } from '../../lib/mail';
export const prerender = false;
export const POST: APIRoute = async ({ request, clientAddress }) => {
  const entry = contactSchema.safeParse(await input(request));
  if (!entry.success) return response({ ok: false, error: 'Check the fields and try again.' }, 400);
  const { name, email, topic, game, message } = entry.data;
  const id = randomUUID();
  try {
    if (!(await withinLimit('contact', clientAddress, 5, 3600000))) return response({ ok: false, error: 'Please try again later.' }, 429);
    await database().orm.insert(contactMessages).values({ id, name, email, topic, game, message });
  } catch { return response({ ok: false, error: 'Contact is temporarily unavailable.' }, 503); }
  try {
    await sendMail(process.env.MAIL_TO || 'support@adnexatech.in', 'IRPGUniverse · ' + topic,
      [name, email, game, message, 'Reference ' + id].join('\n\n'), email);
  } catch { return response({ ok: true, reference: id, delivered: false }, 202); }
  return response({ ok: true, reference: id, delivered: true });
};
