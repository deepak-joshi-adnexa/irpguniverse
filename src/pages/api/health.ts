import type { APIRoute } from 'astro';
import { database } from '../../lib/db';
import { response } from '../../lib/http';
export const prerender = false;
export const GET: APIRoute = async () => {
  const version = process.env.APP_VERSION || 'local';
  try {
    await database().pool.query('SELECT 1');
    return response({ ok: true, version, db: 'up' });
  } catch { return response({ ok: false, version, db: 'down' }, 503); }
};
