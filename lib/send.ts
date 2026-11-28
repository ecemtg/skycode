// Formları sitenin kendi sunucusuna (/api/...) gönderir; sunucu kontrol edip n8n'e iletir.
export type SendError = 'pending' | 'rate_limit' | 'invalid' | 'timeout' | 'unavailable';
export type SendResult = { ok: true } | { ok: false; error: SendError; fields: string[] };

export async function sendForm(url: string, payload: object): Promise<SendResult> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: string[] };
    if (res.ok && out.ok) return { ok: true };
    const error = (['pending', 'rate_limit', 'invalid', 'timeout'] as const).find((e) => e === out.error) ?? 'unavailable';
    return { ok: false, error, fields: out.fields ?? [] };
  } catch {
    return { ok: false, error: 'unavailable', fields: [] };
  }
}
