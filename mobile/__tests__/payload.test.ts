import { CONSULTS, type ConsultKey, type InfoField } from '@/lib/consult';
import { validateContact, validateOrder } from '@/lib/server/validate';
import { contactErrors, contactPayload, dateFromYmd, hm, pickerCommit, orderErrors, orderPayload, ymd, type OrderValues } from '@/payload';
import { submitContact } from '@/api';

// Her alan için geçerli bir örnek değer
const SAMPLE: Record<InfoField, string> = {
  name: 'Ayşe Yılmaz', birthDate: '1990-12-06', birthTime: '14:30', birthPlace: 'İzmir, Türkiye', livePlace: 'İstanbul',
  p2Name: 'Mehmet Kaya', p2BirthDate: '1988-03-21', p2BirthTime: '07:05', p2BirthPlace: 'Ankara', relation: 'partner',
  question: 'Bu iş görüşmesi olumlu sonuçlanacak mı?', askPlace: 'İstanbul',
};
const valid = (key: ConsultKey): OrderValues => {
  const v: OrderValues = { email: 'ayse@example.com', phone: '0532 123 45 67', consent: true };
  for (const f of CONSULTS[key].fields) v[f] = SAMPLE[f];
  return v;
};
const KEYS = Object.keys(CONSULTS) as ConsultKey[];

describe('tarih ve saat biçimi', () => {
  test('ymd yerel tarihi kullanır (gece yarısı kaymaz)', () => {
    expect(ymd(new Date(1990, 11, 6, 0, 30))).toBe('1990-12-06');
  });
  test('seçiciye verilen tarih öğlen 12:00 (saat dilimi farkı günü kaydırmasın)', () => {
    const d = dateFromYmd('1990-12-06');
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([1990, 11, 6, 12]);
  });
  test('seçiciden gelen tarih 11 saate kadar kaysa da aynı gün kalır', () => {
    for (const s of ['1990-12-06', '1995-08-05', '2000-02-29']) {
      const d = dateFromYmd(s);
      expect(ymd(new Date(d.getTime() + 11 * 36e5))).toBe(s);
      expect(ymd(new Date(d.getTime() - 11 * 36e5))).toBe(s);
    }
  });
  test('hm iki haneli saat:dakika', () => {
    expect(hm(new Date(2000, 0, 1, 7, 5))).toBe('07:05');
  });
});

describe('Form 1 verisi', () => {
  test.each(KEYS)('%s: sunucu doğrulayıcısından geçer, source=mobile', (key) => {
    const r = validateOrder(orderPayload(key, valid(key), 'tr') as Record<string, unknown>);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.data.source).toBe('mobile');
  });
  test('horary verisinde doğum tarihi yok', () => {
    expect(orderPayload('horary', valid('horary'), 'tr')).not.toHaveProperty('birthDate');
  });
  test('boşluklu telefon kabul edilir', () => {
    expect(orderErrors('birth', valid('birth'))).toEqual([]);
  });
  test('hatalı e-posta ve onaysız gönderim işaretlenir', () => {
    const errs = orderErrors('birth', { ...valid('birth'), email: 'abc', consent: false });
    expect(errs).toEqual(expect.arrayContaining(['email', 'consent']));
  });
  test('sinastri: ilişki türü listede değilse hata', () => {
    expect(orderErrors('synastry', { ...valid('synastry'), relation: 'neighbor' })).toEqual(['relation']);
  });
  test('istemci kontrolünden geçen her şey sunucudan da geçer', () => {
    for (const key of KEYS) {
      expect(orderErrors(key, valid(key))).toEqual([]);
      expect(validateOrder(orderPayload(key, valid(key), 'en') as Record<string, unknown>).ok).toBe(true);
    }
  });
});

describe('Form 2 verisi', () => {
  const ok = { name: 'Ayşe Yılmaz', email: 'ayse@example.com', topic: 'general', message: 'Merhaba, bir sorum var.', consent: true };
  test('sunucu doğrulayıcısından geçer, dil korunur', () => {
    const r = validateContact(contactPayload(ok, 'en') as Record<string, unknown>);
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.data.lang).toBe('en'); expect(r.data.source).toBe('mobile'); }
  });
  test('paket kimliğiyle konu da geçer', () => {
    expect(validateContact(contactPayload({ ...ok, topic: 'skc-horary' }, 'tr') as Record<string, unknown>).ok).toBe(true);
  });
  test('kısa mesaj işaretlenir', () => {
    expect(contactErrors({ ...ok, message: 'kısa' })).toEqual(['message']);
  });
});

describe('gönderim', () => {
  const real = globalThis.fetch;
  afterEach(() => { globalThis.fetch = real; });
  test('ağ hatasında unavailable döner', async () => {
    globalThis.fetch = jest.fn().mockRejectedValue(new Error('offline'));
    expect(await submitContact({})).toEqual({ ok: false, error: 'unavailable', fields: [] });
  });
  test('502 yanıtında unavailable döner', async () => {
    globalThis.fetch = jest.fn().mockResolvedValue({ ok: false, status: 502, json: async () => ({ ok: false, error: 'unavailable' }) });
    expect(await submitContact({})).toMatchObject({ ok: false, error: 'unavailable' });
  });
  test('istek canlı sitenin /api/contact adresine gider', async () => {
    const f = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    globalThis.fetch = f;
    expect(await submitContact({ a: 1 })).toEqual({ ok: true });
    expect(f.mock.calls[0][0]).toBe('https://skycode-phi.vercel.app/api/contact');
  });
});

describe('tarih/saat seçici kendiliğinden değer yazmaz', () => {
  test('açmak ya da vazgeçmek boş alanı doldurmaz', () => {
    expect(pickerCommit('open', '', '1990-01-01')).toBe('');
    expect(pickerCommit('dismiss', '', '12:00')).toBe('');
  });
  test('"Tamam" ekrandaki değeri onaylar', () => {
    expect(pickerCommit('done', '', '1990-01-01')).toBe('1990-01-01');
  });
  test('daha önce seçilmiş değer korunur', () => {
    expect(pickerCommit('dismiss', '1990-12-06', '1990-01-01')).toBe('1990-12-06');
    expect(pickerCommit('done', '1990-12-06', '1990-12-06')).toBe('1990-12-06');
  });
});
