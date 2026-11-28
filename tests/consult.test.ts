import { describe, expect, test } from 'vitest';
import { solarPeriod } from '@/lib/consult';
import { formatDate, toISO } from '@/components/DateInput';
import { formatTime, TIME_RE } from '@/components/TimeInput';

// Güneş Dönüşü dönemi: sonraki doğum gününe 3 aydan fazla varsa içinde bulunulan yıl, azsa gelecek yıl
describe('Güneş Dönüşü yorum dönemi', () => {
  const now = new Date(2026, 10, 28, 12); // 28 Kasım 2026
  test('doğum günü 3 aydan yakınsa gelecek dönem', () => {
    expect(solarPeriod('1990-12-06', 'en', now)).toBe('6 December 2026 – 6 December 2027');
    expect(solarPeriod('1990-01-10', 'en', now)).toBe('10 January 2027 – 10 January 2028');
  });
  test('doğum günü 3 aydan uzaksa içinde bulunulan dönem', () => {
    expect(solarPeriod('1990-03-15', 'en', now)).toBe('15 March 2026 – 15 March 2027');
  });
  test('29 Şubat doğumlu: artık olmayan yılda 28 Şubat', () => {
    expect(solarPeriod('1992-02-29', 'en', now)).toBe('28 February 2027 – 29 February 2028');
  });
  test('ay sonunda 3 ay hesabı taşmaz (30 Kasım + 3 ay = 28 Şubat, 2 Mart değil)', () => {
    expect(solarPeriod('1990-03-01', 'en', new Date(2026, 10, 30, 12))).toBe('1 March 2026 – 1 March 2027');
  });
  test('Türkçe tarih ve boş giriş', () => {
    expect(solarPeriod('1990-12-06', 'tr', now)).toBe('6 Aralık 2026 – 6 Aralık 2027');
    expect(solarPeriod('', 'tr', now)).toBe('');
  });
});

describe('tarih kutusu (GG.AA.YYYY)', () => {
  test('yazdıkça noktalar eklenir', () => {
    expect(formatDate('06121990')).toBe('06.12.1990');
    expect(formatDate('0612')).toBe('06.12');
    expect(formatDate('06/12/1990xyz')).toBe('06.12.1990');
  });
  test('sunucu biçimine çevrilir, olmayan tarih boş döner', () => {
    expect(toISO('06.12.1990')).toBe('1990-12-06');
    expect(toISO('29.02.2024')).toBe('2024-02-29');
    expect(toISO('31.02.2000')).toBe('');
    expect(toISO('29.02.2023')).toBe('');
    expect(toISO('6.12.1990')).toBe('');
    expect(toISO('')).toBe('');
  });
});

describe('saat kutusu (SS:DD)', () => {
  test('yazdıkça iki nokta eklenir, 00 saati korunur', () => {
    expect(formatTime('0020')).toBe('00:20');
    expect(formatTime('14')).toBe('14');
    expect(formatTime('14:305')).toBe('14:30');
  });
  test('geçerli saat kuralı', () => {
    expect(TIME_RE.test('00:20')).toBe(true);
    expect(TIME_RE.test('24:00')).toBe(false);
    expect(TIME_RE.test('7:05')).toBe(false);
  });
});
