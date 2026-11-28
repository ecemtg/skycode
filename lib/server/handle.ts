import { NextResponse, type NextRequest } from 'next/server';

// İki formun ortak sunucu akışı: istek sınırı → boyut/JSON kontrolü → alan kontrolü → n8n'e iletme.
// Webhook adresi ve gizli anahtar yalnızca sunucuda (.env.local / Vercel Env), tarayıcıya hiç gitmez.

// --- İstek sınırı (rate limit): aynı IP'den dakikada en fazla LIMIT istek, fazlası 429 ---
const LIMIT = 10, WINDOW = 60_000;
const hits = new Map<string, number[]>();

export function limited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k); // bellek temizliği
  return list.length > LIMIT ? Math.ceil((WINDOW - (now - list[0])) / 1000) : 0;
}

export const ip = (req: NextRequest) => req.headers.get('x-forwarded-for')?.split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
const json = (body: object, status: number, headers?: Record<string, string>) => NextResponse.json(body, { status, headers });

type Validated = { ok: true; data: object } | { ok: false; fields: readonly string[] };

export async function handleForm(req: NextRequest, name: 'order' | 'contact', webhook: string | undefined, validate: (b: Record<string, unknown>) => Validated) {
  const wait = limited(name + ':' + ip(req));
  if (wait) return json({ ok: false, error: 'rate_limit' }, 429, { 'Retry-After': String(wait) });

  const raw = await req.text();
  if (raw.length > 10_000) return json({ ok: false, error: 'too_large' }, 413);
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return json({ ok: false, error: 'bad_json' }, 400);

  const v = validate(body as Record<string, unknown>);
  if (!v.ok) return json({ ok: false, error: 'invalid', fields: v.fields }, 400);

  // n8n henüz bağlı değilse: geliştirme ortamında form denenebilsin diye "alındı" denir, canlıda hata verilir
  if (!webhook) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[${name}] N8N webhook tanımlı değil; veri n8n'e gönderilmedi.`, v.data);
      return json({ ok: true, demo: true }, 200);
    }
    return json({ ok: false, error: 'unavailable' }, 503);
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Skycode-Secret': process.env.N8N_WEBHOOK_SECRET ?? '' },
      body: JSON.stringify(v.data),
      signal: AbortSignal.timeout(15_000),
      cache: 'no-store',
    });
    const out = (await res.json().catch(() => ({}))) as { status?: string };
    // n8n "aynı e-posta + aynı konuda cevaplanmamış kayıt var" derse
    if (out.status === 'pending') return json({ ok: false, error: 'pending' }, 409);
    if (!res.ok) return json({ ok: false, error: 'unavailable' }, 502);
    return json({ ok: true }, 200);
  } catch (e) {
    console.error(`[${name}] n8n'e ulaşılamadı`, e);
    // Zaman aşımı: n8n talebi almış olabilir, ziyaretçiye "tekrar gönderme, bekle" denir
    if (e instanceof Error && e.name === 'TimeoutError') return json({ ok: false, error: 'timeout' }, 504);
    return json({ ok: false, error: 'unavailable' }, 502);
  }
}
