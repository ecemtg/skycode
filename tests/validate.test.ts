import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { validateContact, validateOrder } from '@/lib/server/validate';
import { validateChat } from '@/lib/server/chat';

// "Bugün" sabit: 28 Kasım 2026 öğlen (İstanbul)
beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-11-28T09:00:00Z')); });
afterEach(() => { vi.useRealTimers(); });

const base = { email: 'ayse@example.com', phone: '0532 123 45 67', consent: true };
const birth = { ...base, productId: 'skc-birth', name: 'Ayşe Yılmaz', birthDate: '1990-12-06', birthTime: '14:30', birthPlace: 'İzmir' };
const synastry = { ...birth, productId: 'skc-synastry', p2Name: 'Mehmet Kaya', p2BirthDate: '1988-03-21', p2BirthTime: '07:05', p2BirthPlace: 'Ankara', relation: 'partner' };
const horary = { ...base, productId: 'skc-horary', name: 'Ali Veli', question: 'İşe alınacak mıyım?', askPlace: 'İstanbul' };
const fieldsOf = (r: ReturnType<typeof validateOrder>) => (r.ok ? [] : r.fields);

describe('Form 1 (danışmanlık talebi) — sunucu kuralları', () => {
  test('geçerli horary: e-posta küçük harfe çevrilir, soru anı eklenir, doğum bilgisi yok', () => {
    const r = validateOrder({ ...horary, email: ' A@B.COM ', phone: '+90 (532) 123-45-67' });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data.email).toBe('a@b.com');
    expect(r.data.details).toHaveProperty('askedAt');
    expect(r.data.details).not.toHaveProperty('birthDate');
    expect(r.data.source).toBe('web'); // belirtilmezse web
  });
  test('kaynak yalnız web ya da mobile olabilir', () => {
    const src = (s: unknown) => { const r = validateOrder({ ...birth, source: s }); return r.ok ? r.data.source : null; };
    expect(src('mobile')).toBe('mobile');
    expect(src('hacker')).toBe('web');
  });
  test('formda olmayan alanlar n8n e gitmez', () => {
    const r = validateOrder({ ...birth, extra: '<script>', question: 'gizli soru metni' });
    expect(r.ok && Object.keys(r.data.details).sort()).toEqual(['birthDate', 'birthPlace', 'birthTime', 'name']);
  });
  test('KVKK onayı gerçekten true olmalı ("true" yazısı yetmez)', () => {
    expect(fieldsOf(validateOrder({ ...birth, consent: 'true' }))).toContain('consent');
    expect(fieldsOf(validateOrder({ ...birth, consent: undefined }))).toContain('consent');
  });
  test('bilinmeyen paket reddedilir', () => {
    expect(fieldsOf(validateOrder({ ...birth, productId: 'skc-x' }))).toEqual(['productId']);
    expect(fieldsOf(validateOrder({ ...birth, productId: undefined }))).toEqual(['productId']);
  });
  test('ad 3–120 karakter', () => {
    expect(fieldsOf(validateOrder({ ...birth, name: 'Al' }))).toContain('name');
    expect(fieldsOf(validateOrder({ ...birth, name: 'a'.repeat(121) }))).toContain('name');
    expect(validateOrder({ ...birth, name: 'a'.repeat(120) }).ok).toBe(true);
  });
  test('sinastri: ilişki türü anahtar olmalı, ekrandaki yazı değil', () => {
    expect(validateOrder(synastry).ok).toBe(true);
    expect(fieldsOf(validateOrder({ ...synastry, relation: 'Arkadaş' }))).toEqual(['relation']);
    expect(fieldsOf(validateOrder({ ...synastry, p2BirthTime: '' }))).toEqual(['p2BirthTime']);
  });
  test('horary sorusu 10–1000 karakter', () => {
    expect(fieldsOf(validateOrder({ ...horary, question: 'kısa soru' }))).toContain('question');
    expect(fieldsOf(validateOrder({ ...horary, question: 'x'.repeat(1001) }))).toContain('question');
  });
  test('Güneş Dönüşü: yorum dönemi sunucuda hesaplanıp talebe eklenir', () => {
    const r = validateOrder({ ...birth, productId: 'skc-solar', livePlace: 'İstanbul' });
    expect(r.ok && r.data.details.period).toBe('6 Aralık 2026 – 6 Aralık 2027');
    const r2 = validateOrder(birth);
    expect(r2.ok && r2.data.details).not.toHaveProperty('period');
  });
  test('birden fazla hata birlikte döner', () => {
    expect(fieldsOf(validateOrder({ ...birth, name: '', email: 'abc', phone: '12', consent: false }))).toEqual(['name', 'email', 'phone', 'consent']);
  });
});

describe('doğum tarihi ve saati', () => {
  const d = (birthDate: string) => fieldsOf(validateOrder({ ...birth, birthDate }));
  const t = (birthTime: string) => fieldsOf(validateOrder({ ...birth, birthTime }));
  test('olmayan tarihler reddedilir', () => {
    expect(d('2023-02-29')).toEqual(['birthDate']);
    expect(d('1990-13-01')).toEqual(['birthDate']);
    expect(d('1990-12-32')).toEqual(['birthDate']);
    expect(d('06.12.1990')).toEqual(['birthDate']);
  });
  test('artık yıl 29 Şubat geçerli', () => { expect(d('2024-02-29')).toEqual([]); });
  test('1900 öncesi ve gelecek reddedilir, bugün geçerli', () => {
    expect(d('1899-12-31')).toEqual(['birthDate']);
    expect(d('1900-01-01')).toEqual([]);
    expect(d('2026-11-29')).toEqual(['birthDate']);
    expect(d('2026-11-28')).toEqual([]);
  });
  test('saat 00:00–23:59, iki haneli', () => {
    expect(t('00:20')).toEqual([]);
    expect(t('23:59')).toEqual([]);
    expect(t('24:00')).toEqual(['birthTime']);
    expect(t('7:05')).toEqual(['birthTime']);
    expect(t('12:60')).toEqual(['birthTime']);
  });
});

describe('telefon', () => {
  const p = (phone: string) => fieldsOf(validateOrder({ ...birth, phone }));
  test('boşluk, parantez ve tire kabul edilir', () => {
    expect(p('0532 123 45 67')).toEqual([]);
    expect(p('+90 (532) 123-45-67')).toEqual([]);
  });
  test('çok kısa, çok uzun ya da ortada + olan numara reddedilir', () => {
    expect(p('123456789')).toEqual(['phone']);
    expect(p('1234567890123456')).toEqual(['phone']);
    expect(p('90+5321234567')).toEqual(['phone']);
    expect(p('0532-ABC-45-67')).toEqual(['phone']);
  });
});

describe('Form 2 (iletişim) — sunucu kuralları', () => {
  const ok = { name: 'Ayşe Yılmaz', email: 'ayse@example.com', topic: 'general', message: 'Merhaba, bir sorum var.', consent: true };
  const f = (x: object) => { const r = validateContact({ ...ok, ...x }); return r.ok ? [] : r.fields; };
  test('genel soru ve paket konusu doğru adla gider', () => {
    const g = validateContact(ok), s = validateContact({ ...ok, topic: 'skc-solar' });
    expect(g.ok && g.data.productName).toBe('Genel soru');
    expect(s.ok && s.data.productName).toBe('Güneş Dönüş Haritası');
  });
  test('konu boş ya da bilinmeyen olamaz', () => {
    expect(f({ topic: '' })).toEqual(['topic']);
    expect(f({ topic: 'skc-x' })).toEqual(['topic']);
  });
  test('mesaj 10–2000 karakter (baştaki/sondaki boşluklar sayılmaz)', () => {
    expect(f({ message: '123456789' })).toEqual(['message']);
    expect(f({ message: '          a         ' })).toEqual(['message']);
    expect(f({ message: 'x'.repeat(2001) })).toEqual(['message']);
    expect(f({ message: 'x'.repeat(2000) })).toEqual([]);
  });
  test('onaysız ve hatalı e-posta', () => { expect(f({ consent: false, email: 'a@b' })).toEqual(['email', 'consent']); });
});

describe('Sagi sohbet isteği', () => {
  const sid = '3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9c';
  test('geçerli istek, dil yalnız tr/en', () => {
    const r = validateChat({ sessionId: sid, message: 'Mars neyi temsil eder?', consent: true, lang: 'de' });
    expect(r.ok && r.data.lang).toBe('tr');
  });
  test('rastgele olmayan (v1) oturum numarası, boş ve uzun mesaj reddedilir', () => {
    expect(validateChat({ sessionId: '3f2b8c1e-9a4d-1e7b-8c2a-1d5e6f7a8b9c', message: 'merhaba', consent: true }).ok).toBe(false);
    expect(validateChat({ sessionId: sid, message: '   ', consent: true }).ok).toBe(false);
    expect(validateChat({ sessionId: sid, message: 'x'.repeat(501), consent: true }).ok).toBe(false);
    expect(validateChat({ sessionId: 'abc', message: 'merhaba', consent: true }).ok).toBe(false);
  });
  test('KVKK onayı olmadan istek reddedilir', () => {
    expect(validateChat({ sessionId: sid, message: 'merhaba' }).ok).toBe(false);
    expect(validateChat({ sessionId: sid, message: 'merhaba', consent: 'true' }).ok).toBe(false);
    expect(validateChat({ sessionId: sid, message: 'merhaba', consent: false }).ok).toBe(false);
  });
});
