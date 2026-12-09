import { defineMiddleware } from 'astro:middleware';

// Static and dynamic requests receive the same security headers in the Node entry point.
export const onRequest = defineMiddleware(async (_context, next) => next());
