import type { APIRoute } from 'astro';

export const prerender = false;

export const ALL: APIRoute = () => Response.json({ error: 'This service has been retired.' }, { status: 410 });
