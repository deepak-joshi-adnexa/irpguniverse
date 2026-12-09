export function response(data: object, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
export async function input(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return null;
  try {
    const text = await request.text();
    return text.length <= 16000 ? JSON.parse(text) : null;
  } catch { return null; }
}
