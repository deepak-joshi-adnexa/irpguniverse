import type { APIRoute } from 'astro';
import { dispatchSitemap } from '../../lib/news-sitemap';

export const prerender = false;
export const GET: APIRoute = ({ site }) => dispatchSitemap(site!, false);
