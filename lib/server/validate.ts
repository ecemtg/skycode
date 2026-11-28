import { CONSULTS, RELATIONS, solarPeriod, type ConsultKey, type InfoField } from '@/lib/consult';
import { okEmail, okPhone, okText, TEXT_MAX } from '@/lib/rules';

// Sunucu tarafı kontrol: tarayıcıdaki kontrol atlatılabilir, bu yüzden her şey burada yeniden denetlenir.
// Geçersiz alanların adları döner; tarayıcı bu adlara göre kendi dilindeki uyarıyı gösterir.

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const SOURCES = ['web', 'mobile'] as const;
export type Source = (typeof SOURCES)[number];

type Rule = { kind: 'text'; min: number; max: number } | { kind: 'date' } | { kind: 'time' } | { kind: 'select' };
const T = (min: number, max = TEXT_MAX): Rule => ({ kind: 'text', min, max });

const RULES: Record<InfoField, Rule> = {
  name: T(3), birthDate: { kind: 'date' }, birthTime: { kind: 'time' }, birthPlace: T(2), livePlace: T(2),
  p2Name: T(3), p2BirthDate: { kind: 'date' }, p2BirthTime: { kind: 'time' }, p2BirthPlace: T(2),
  relation: { kind: 'select' }, question: T(10, 1000), askPlace: T(2),
};

const str = (x: unknown) => (typeof x === 'string' ? x.trim() : '');

// "1990-12-06" biçiminde, gerçekten var olan, 1900 ile bugün arasında bir tarih mi?
function okDate(s: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  const real = d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
  return real && s >= '1900-01-01' && s <= new Date().toISOString().slice(0, 10);
}

function check(rule: Rule, v: string) {
  if (rule.kind === 'date') return okDate(v);
  if (rule.kind === 'time') return TIME.test(v);
  if (rule.kind === 'select') return (RELATIONS as readonly string[]).includes(v);
  return okText(v, rule.min, rule.max);
}

const lang = (x: unknown) => (x === 'en' ? 'en' : 'tr');
const source = (x: unknown): Source => ((SOURCES as readonly string[]).includes(x as string) ? (x as Source) : 'web');

export type Result<T> = { ok: true; data: T } | { ok: false; fields: string[] };

// Form 1: danışmanlık talebi
export function validateOrder(b: Record<string, unknown>) {
  const key = (Object.keys(CONSULTS) as ConsultKey[]).find((k) => CONSULTS[k].id === b.productId);
  if (!key) return { ok: false, fields: ['productId'] } as const;
  const c = CONSULTS[key];
  const fields: string[] = [];
  const details: Partial<Record<InfoField, string>> = {};
  for (const f of c.fields) {
    const v = str(b[f]);
    if (!check(RULES[f], v)) fields.push(f);
    else details[f] = v;
  }
  const email = str(b.email).toLowerCase(), phone = str(b.phone);
  if (!okEmail(email)) fields.push('email');
  if (!okPhone(phone)) fields.push('phone');
  if (b.consent !== true) fields.push('consent');
  if (fields.length) return { ok: false, fields } as const;

  const now = new Date().toISOString();
  return {
    ok: true,
    data: {
      event: 'order_created',
      name: details.name!,
      productId: c.id,
      productName: c.text.tr.title.replace(/ Nedir\?$/, ''),
      phone,
      email,
      quantity: 1,
      source: source(b.source),
      lang: lang(b.lang),
      // horary: sorunun sorulduğu an; Güneş Dönüşü: formda gösterilen yorum dönemi (tabloda/e-postada da görünsün)
      details: { ...details, ...(key === 'horary' ? { askedAt: now } : {}), ...(key === 'solar' ? { period: solarPeriod(details.birthDate!, 'tr') } : {}) },
      consent: true,
      submittedAt: now,
    },
  } as const;
}

// Form 2: iletişim mesajı. Konu = "general" ya da bir danışmanlık paket kimliği.
export function validateContact(b: Record<string, unknown>) {
  const fields: string[] = [];
  const name = str(b.name), email = str(b.email).toLowerCase(), message = str(b.message), topic = str(b.topic);
  const c = Object.values(CONSULTS).find((x) => x.id === topic);
  if (!okText(name, 3)) fields.push('name');
  if (!okEmail(email)) fields.push('email');
  if (topic !== 'general' && !c) fields.push('topic');
  if (!okText(message, 10, 2000)) fields.push('message');
  if (b.consent !== true) fields.push('consent');
  if (fields.length) return { ok: false, fields } as const;

  return {
    ok: true,
    data: {
      event: 'contact_message',
      name,
      productId: topic,
      productName: c ? c.text.tr.title.replace(/ Nedir\?$/, '') : 'Genel soru',
      email,
      message,
      source: source(b.source),
      lang: lang(b.lang),
      consent: true,
      submittedAt: new Date().toISOString(),
    },
  } as const;
}
