import Anthropic from '@anthropic-ai/sdk';
import type { APIRoute } from 'astro';
import { input, response } from '../../lib/http';
import { askSchema } from '../../lib/schemas';
import { withinLimit } from '../../lib/ratelimit';
import { ask } from '../../lib/ask';
export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const parsed = askSchema.safeParse(await input(request));
  if (!parsed.success) return response({ ok: false, error: 'Enter a question of 3 to 500 characters.' }, 400);
  const { question, game, stage } = parsed.data;
  try {
    const limit = Number(process.env.ASK_DAILY_LIMIT || 20);
    if (!(await withinLimit('ask', clientAddress, limit, 86400000))) return response({ ok: false, error: 'Daily question limit reached.' }, 429);
    const result = await ask(question, game, stage);
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const emit = (type: string, data: unknown) => controller.enqueue(encoder.encode('event: ' + type + '\ndata: ' + JSON.stringify(data) + '\n\n'));
        if (!result) {
          emit('text', "That isn't in our guides yet.");
          emit('citations', [{ title: 'Game guide library', url: '/games/' }]);
          controller.close();
          return;
        }
        if (result.matches) {
          emit('text', result.matches.length
            ? 'Guide matches for your question. Open a section for the full details.'
            : "That isn't in our guides yet. Try searching by game, boss, or location.");
          emit('citations', result.matches.length ? result.matches : [{ title: 'Search guides', url: '/search/' }]);
          controller.close();
          return;
        }
        try {
          for (let event = result.first; !event.done; event = await result.iterator.next()) {
            if (event.value.type === 'content_block_delta' && event.value.delta.type === 'text_delta') {
              emit('text', event.value.delta.text);
            }
          }
          const final = await result.stream.finalMessage();
          if (String(final.stop_reason) === 'refusal') {
            emit('fallback', 'The Codex could not answer that question. Try the relevant game guide.');
          }
          const links = new Map<string, { title: string; url: string }>();
          for (const block of final.content) {
            if (block.type !== 'text') continue;
            for (const citation of block.citations || []) {
              if (!('document_index' in citation)) continue;
              const document = result.documents[citation.document_index];
              if (document) links.set(document.url, { title: document.title, url: document.url });
            }
          }
          emit('citations', [...links.values()]);
        } catch { emit('fallback', 'The Codex is temporarily unavailable.'); }
        finally { controller.close(); }
      },
      cancel() { result?.stream?.abort(); },
    });
    return new Response(stream, { headers: { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-store' } });
  } catch (error) {
    return error instanceof Anthropic.RateLimitError
      ? response({ ok: false, error: 'Please try again later.' }, 429)
      : response({ ok: false, error: 'The Codex is temporarily unavailable.' }, 503);
  }
};
