import { CONSULTS, RELATIONS, type ConsultKey, type InfoField } from '@/lib/consult';
import type { Lang } from '@/lib/routes';

// Formdan sunucuya giden veri ve gönderim öncesi kontrol.
// Kurallar sitenin sunucusundaki kontrolle (lib/server/validate.ts) aynıdır; testler bu ikisinin uyumunu denetler.

const pad = (n: number) => String(n).padStart(2, '0');
// Tarih seçici yerel saatle çalışır; toISOString() kullanılırsa gece yarısı doğumlar bir gün kayar.
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// Seçiciye verilen tarih öğlen 12:00: telefonun takvimi ile uygulama eski yıllar için saat dilimini
// farklı yorumlayabiliyor (Türkiye 2016 öncesi kışın UTC+2); gece yarısı olursa gün kayıyor.
export const dateFromYmd = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
// Tarih/saat seçici: alan yalnızca kullanıcı bir değer seçince ya da ekrandakini "Tamam" ile onaylayınca dolar.
// Açıp vazgeçmek uydurma bir tarih/saat (ör. 12:00) bırakmasın.
export const pickerCommit = (event: 'open' | 'dismiss' | 'done', value: string, shown: string) =>
  event === 'done' ? value || shown : value;
export const hm = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

export type OrderValues = Partial<Record<InfoField | 'email' | 'phone', string>> & { consent: boolean };
export type ContactValues = { name: string; email: string; topic: string; message: string; consent: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const str = (x?: string) => (x ?? '').trim();
const okEmail = (v: string) => v.length <= 254 && EMAIL.test(v);
const okPhone = (v: string) => /^\+?\d{10,15}$/.test(v.replace(/[\s()-]/g, ''));
const okText = (v: string, min: number, max = 120) => v.length >= min && v.length <= max;

function okDate(s: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  const real = d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3];
  return real && s >= '1900-01-01' && s <= ymd(new Date());
}

function okField(f: InfoField, v: string) {
  switch (f) {
    case 'birthDate': case 'p2BirthDate': return okDate(v);
    case 'birthTime': case 'p2BirthTime': return TIME.test(v);
    case 'relation': return (RELATIONS as readonly string[]).includes(v);
    case 'name': case 'p2Name': return okText(v, 3);
    case 'question': return okText(v, 10, 1000);
    default: return okText(v, 2); // yer alanları
  }
}

export function orderErrors(key: ConsultKey, v: OrderValues): string[] {
  const errs: string[] = CONSULTS[key].fields.filter((f) => !okField(f, str(v[f])));
  if (!okEmail(str(v.email).toLowerCase())) errs.push('email');
  if (!okPhone(str(v.phone))) errs.push('phone');
  if (!v.consent) errs.push('consent');
  return errs;
}

export function orderPayload(key: ConsultKey, v: OrderValues, lang: Lang) {
  const out: Record<string, unknown> = { productId: CONSULTS[key].id };
  for (const f of CONSULTS[key].fields) out[f] = str(v[f]);
  return { ...out, email: str(v.email), phone: str(v.phone), consent: true, lang, source: 'mobile' };
}

export function contactErrors(v: ContactValues): string[] {
  const errs: string[] = [];
  if (!okText(str(v.name), 3)) errs.push('name');
  if (!okEmail(str(v.email).toLowerCase())) errs.push('email');
  if (v.topic !== 'general' && !Object.values(CONSULTS).some((c) => c.id === v.topic)) errs.push('topic');
  if (!okText(str(v.message), 10, 2000)) errs.push('message');
  if (!v.consent) errs.push('consent');
  return errs;
}

export function contactPayload(v: ContactValues, lang: Lang) {
  return { name: str(v.name), email: str(v.email), topic: v.topic, message: str(v.message), consent: true, lang, source: 'mobile' };
}
