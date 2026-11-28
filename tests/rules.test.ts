import { describe, expect, test } from 'vitest';
import { okEmail, okPhone, okText, TEXT_MAX } from '@/lib/rules';
import { validateOrder } from '@/lib/server/validate';

// Tarayıcı ve sunucu aynı kuralları kullanır: tarayıcının geçirdiğini sunucu reddetmemeli (ve tersi)
const order = (x: object) => validateOrder({ productId: 'skc-horary', name: 'Ali Veli', question: 'İşe alınacak mıyım?', askPlace: 'İstanbul', email: 'a@b.com', phone: '05321234567', consent: true, ...x });
const serverOk = (field: string, x: object) => { const r = order(x); return r.ok || !(r.fields as readonly string[]).includes(field); };

describe('ortak kurallar', () => {
  test('telefon: tarayıcı ve sunucu aynı sonucu verir', () => {
    for (const p of ['0532 123 45 67', '+90 (532) 123-45-67', '90+5321234567', '++905321234567', '123456789', '1234567890123456', '0532-ABC-4567', '']) {
      expect(okPhone(p), p).toBe(serverOk('phone', { phone: p }));
    }
  });
  test('e-posta: tarayıcı ve sunucu aynı sonucu verir', () => {
    for (const e of ['a@b.com', ' A@B.COM ', 'a@b', 'ab.com', 'a b@c.com', 'a@' + 'b'.repeat(250) + '.com', '']) {
      expect(okEmail(e), e).toBe(serverOk('email', { email: e }));
    }
  });
  test('ad: en az 3, en çok 120 karakter (tarayıcı ve sunucu aynı)', () => {
    expect(TEXT_MAX).toBe(120);
    for (const n of ['Al', 'Ali', 'a'.repeat(120), 'a'.repeat(121), '   Ali   ']) {
      expect(okText(n, 3), n).toBe(serverOk('name', { name: n }));
    }
  });
});
