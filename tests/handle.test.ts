import { afterEach, describe, expect, test, vi } from 'vitest';
import type { NextRequest } from 'next/server';
import { handleForm, limited } from '@/lib/server/handle';
import { validateContact } from '@/lib/server/validate';
import { sendForm } from '@/lib/send';

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

// Her test farklı bir IP kullanır: hız sınırı sayacı modülde ortak
let n = 0;
const req = (body: string) => ({ text: async () => body, headers: new Headers({ 'x-forwarded-for': `10.0.0.${++n}` }) }) as unknown as NextRequest;
const good = JSON.stringify({ name: 'Ayşe Yılmaz', email: 'ayse@example.com', topic: 'general', message: 'Merhaba, bir sorum var.', consent: true });
const n8n = (status: number, body: unknown, raw = false) => vi.fn().mockResolvedValue(new Response(raw ? (body as string) : JSON.stringify(body), { status }));
const send = async (body = good, hook: string | null = 'https://n8n.test/webhook/contact') => {
  const res = await handleForm(req(body), 'contact', hook ?? undefined, validateContact);
  return { status: res.status, body: await res.json() };
};

describe('hız sınırı (dakikada 10)', () => {
  test('10 istek geçer, 11. engellenir, 1 dakika sonra yeniden açılır', () => {
    vi.useFakeTimers();
    for (let i = 0; i < 10; i++) expect(limited('order:1.1.1.1')).toBe(0);
    expect(limited('order:1.1.1.1')).toBeGreaterThan(55);
    vi.advanceTimersByTime(60_001);
    expect(limited('order:1.1.1.1')).toBe(0);
  });
  test('formlar ve IP adresleri ayrı sayılır', () => {
    for (let i = 0; i < 11; i++) limited('order:2.2.2.2');
    expect(limited('contact:2.2.2.2')).toBe(0);
    expect(limited('order:3.3.3.3')).toBe(0);
  });
  test('sınır aşılınca 429 ve Retry-After döner, n8n e gitmez', async () => {
    const f = n8n(200, { ok: true }); vi.stubGlobal('fetch', f);
    const r = { text: async () => good, headers: new Headers({ 'x-forwarded-for': '9.9.9.9' }) } as unknown as NextRequest;
    let last: Response | undefined;
    for (let i = 0; i < 11; i++) last = await handleForm(r, 'contact', 'https://n8n.test', validateContact);
    expect(last!.status).toBe(429);
    expect(Number(last!.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect(f).toHaveBeenCalledTimes(10);
  });
});

describe('sunucu → n8n', () => {
  test('geçerli form n8n e gizli anahtarla gider, 200 döner', async () => {
    vi.stubEnv('N8N_WEBHOOK_SECRET', 'gizli-test');
    const f = n8n(200, { ok: true }); vi.stubGlobal('fetch', f);
    expect(await send()).toEqual({ status: 200, body: { ok: true } });
    const [, init] = f.mock.calls[0];
    expect(init.headers['X-Skycode-Secret']).toBe('gizli-test');
    expect(JSON.parse(init.body).event).toBe('contact_message');
  });
  test('n8n "bekleyen talep var" derse 409 pending', async () => {
    vi.stubGlobal('fetch', n8n(200, { status: 'pending' }));
    expect(await send()).toEqual({ status: 409, body: { ok: false, error: 'pending' } });
  });
  test('n8n hata verirse ya da kapalıysa 502 unavailable', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', n8n(500, 'Internal error', true));
    expect((await send()).status).toBe(502);
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed')));
    expect(await send()).toEqual({ status: 502, body: { ok: false, error: 'unavailable' } });
  });
  test('n8n 15 saniyede cevap vermezse 504 timeout (talep ulaşmış olabilir)', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new DOMException('timeout', 'TimeoutError')));
    expect(await send()).toEqual({ status: 504, body: { ok: false, error: 'timeout' } });
  });
  test('n8n düz yazı döndürse de 200 başarı sayılır', async () => {
    vi.stubGlobal('fetch', n8n(200, 'Workflow was started', true));
    expect((await send()).status).toBe(200);
  });
  test('hatalı form n8n e hiç gitmez: 400 ve hatalı alanlar', async () => {
    const f = n8n(200, { ok: true }); vi.stubGlobal('fetch', f);
    expect(await send(JSON.stringify({ topic: 'general' }))).toEqual({ status: 400, body: { ok: false, error: 'invalid', fields: ['name', 'email', 'message', 'consent'] } });
    expect(f).not.toHaveBeenCalled();
  });
  test('bozuk JSON, dizi ve çok büyük istek reddedilir', async () => {
    vi.stubGlobal('fetch', n8n(200, { ok: true }));
    expect((await send('{bozuk')).body.error).toBe('bad_json');
    expect((await send('[]')).body.error).toBe('bad_json');
    expect((await send('null')).body.error).toBe('bad_json');
    expect((await send('x'.repeat(10_001))).status).toBe(413);
  });
  test('n8n adresi tanımlı değilse: canlıda 503, geliştirmede demo', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubEnv('NODE_ENV', 'production');
    expect(await send(good, null)).toEqual({ status: 503, body: { ok: false, error: 'unavailable' } });
    vi.stubEnv('NODE_ENV', 'development');
    expect(await send(good, null)).toEqual({ status: 200, body: { ok: true, demo: true } });
  });
});

describe('tarayıcıdaki gönderim (sendForm): ziyaretçiye hangi mesaj gösterilir', () => {
  const res = (status: number, body: unknown, raw = false) => vi.stubGlobal('fetch', n8n(status, body, raw));
  test('başarı', async () => { res(200, { ok: true }); expect(await sendForm('/api/contact', {})).toEqual({ ok: true }); });
  test('429 → çok fazla deneme', async () => { res(429, { ok: false, error: 'rate_limit' }); expect(await sendForm('/x', {})).toMatchObject({ error: 'rate_limit' }); });
  test('504 → zaman aşımı (ayrı mesaj)', async () => { res(504, { ok: false, error: 'timeout' }); expect(await sendForm('/x', {})).toEqual({ ok: false, error: 'timeout', fields: [] }); });
  test('409 → bekleyen talep', async () => { res(409, { ok: false, error: 'pending' }); expect(await sendForm('/x', {})).toMatchObject({ error: 'pending' }); });
  test('400 → hatalı alanlar işaretlenir', async () => {
    res(400, { ok: false, error: 'invalid', fields: ['email'] });
    expect(await sendForm('/x', {})).toEqual({ ok: false, error: 'invalid', fields: ['email'] });
  });
  test('413, HTML sayfası ve ağ hatası → genel "iletemedik"', async () => {
    res(413, { ok: false, error: 'too_large' }); expect(await sendForm('/x', {})).toMatchObject({ error: 'unavailable' });
    res(200, '<html>hata</html>', true); expect(await sendForm('/x', {})).toMatchObject({ error: 'unavailable' });
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    expect(await sendForm('/x', {})).toEqual({ ok: false, error: 'unavailable', fields: [] });
  });
});
