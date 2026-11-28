import { NextResponse, type NextRequest } from 'next/server';
import { ip, limited } from '@/lib/server/handle';

// Sagi sohbeti: tarayıcı → /api/chat (kontrol + istek sınırı) → n8n "SKYCODE · Sagi Sohbet" → cevap.
// n8n adresi ve gizli anahtar yalnızca sunucuda.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const MAX_MESSAGE = 500;

export type ChatInput = { sessionId: string; message: string; lang: 'tr' | 'en' };

export function validateChat(b: Record<string, unknown>): { ok: true; data: ChatInput } | { ok: false } {
  const sessionId = typeof b.sessionId === 'string' ? b.sessionId.trim() : '';
  const message = typeof b.message === 'string' ? b.message.trim() : '';
  // KVKK: mesajlar Gemini'ye (yurt dışı) gider → Sagi penceresindeki açık rıza olmadan istek kabul edilmez
  if (b.consent !== true || !UUID.test(sessionId) || !message || message.length > MAX_MESSAGE) return { ok: false };
  return { ok: true, data: { sessionId, message, lang: b.lang === 'en' ? 'en' : 'tr' } };
}

const json = (body: object, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers });

export async function handleChat(req: NextRequest) {
  const wait = limited('chat:' + ip(req));
  if (wait) return json({ ok: false, error: 'rate_limit' }, 429, { 'Retry-After': String(wait) });

  const raw = await req.text();
  if (raw.length > 2_000) return json({ ok: false, error: 'invalid' }, 413);
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return json({ ok: false, error: 'invalid' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ ok: false, error: 'invalid' }, 400);

  const v = validateChat(body as Record<string, unknown>);
  if (!v.ok) return json({ ok: false, error: 'invalid' }, 400);

  const webhook = process.env.N8N_CHAT_WEBHOOK_URL;
  if (!webhook) return json({ ok: false, error: 'unavailable' }, 503);

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Skycode-Secret': process.env.N8N_WEBHOOK_SECRET ?? '' },
      body: JSON.stringify(v.data),
      signal: AbortSignal.timeout(45_000),
      cache: 'no-store',
    });
    const out = (await res.json().catch(() => ({}))) as { reply?: unknown };
    const reply = typeof out.reply === 'string' ? out.reply.trim() : '';
    if (!res.ok || !reply) return json({ ok: false, error: 'unavailable' }, 502);
    return json({ ok: true, reply }, 200);
  } catch (e) {
    console.error('[chat] n8n\'e ulaşılamadı', e);
    return json({ ok: false, error: 'unavailable' }, 502);
  }
}
