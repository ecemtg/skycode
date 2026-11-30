import { describe, expect, it } from 'vitest';
import * as A from 'astronomy-engine';
import { vocByDay, vocPeriods } from '@/lib/voc';

// Karşılaştırma: Cafe Astrology "Void Moon Periods in 2026" (Doğu ABD saati, Aralık'ta UTC−5) → UTC
const ET = (d: number, h: number, mi: number) => Date.UTC(2026, 11, d, h + 5, mi);
const CAFE: [number, number, number][] = [ // [başlangıç, bitiş, girilen burç]
  [ET(2, 4, 10), ET(2, 15, 4), 6], [ET(4, 17, 40), ET(4, 23, 35), 7], [ET(7, 4, 7), ET(7, 10, 6), 8],
  [ET(9, 16, 6), ET(9, 22, 8), 9], [ET(10, 14, 12), ET(12, 11, 5), 10], [ET(14, 17, 39), ET(14, 23, 35), 11],
  [ET(17, 0, 42), ET(17, 9, 34), 0], [ET(19, 11, 40), ET(19, 15, 29), 1], [ET(21, 12, 26), ET(21, 17, 27), 2],
  [ET(23, 12, 1), ET(23, 16, 58), 3], [ET(24, 19, 9), ET(25, 16, 12), 4], [ET(27, 11, 38), ET(27, 17, 13), 5],
  [ET(29, 5, 17), ET(29, 21, 26), 6],
];

describe('Ay boşlukta (modern yöntem)', () => {
  const from = Date.UTC(2026, 11, 2), to = Date.UTC(2026, 11, 30);
  const ps = vocPeriods(A, from, to) as { start: Date; end: Date; sign: number }[];

  it('Aralık 2026 dönemleri Cafe Astrology ile 3 dakika içinde aynı', () => {
    expect(ps).toHaveLength(CAFE.length);
    ps.forEach((p, i) => {
      expect(Math.abs(+p.start - CAFE[i][0])).toBeLessThan(3 * 6e4);
      expect(Math.abs(+p.end - CAFE[i][1])).toBeLessThan(3 * 6e4);
      expect(p.sign).toBe(CAFE[i][2]);
    });
  });

  it('yılın en uzun boşluğu 10–12 Aralık, ~45 saat', () => {
    const long = ps.reduce((a, b) => (+b.end - +b.start > +a.end - +a.start ? b : a));
    expect((+long.end - +long.start) / 36e5).toBeGreaterThan(44);
    expect(long.start.toISOString().slice(0, 10)).toBe('2026-12-10');
  });

  it('dönemler çakışmaz, her biri bitişinden önce başlar', () => {
    ps.forEach((p, i) => {
      expect(+p.start).toBeLessThan(+p.end);
      if (i) expect(+p.start).toBeGreaterThanOrEqual(+ps[i - 1].end);
    });
  });

  it('gece yarısını aşan dönem iki güne de işlenir (Türkiye saati)', () => {
    const days = vocByDay(ps, 2026, 11) as Record<string, { startsHere: boolean; endsHere: boolean }[]>;
    // 10 Ara 22:11 → 12 Ara 19:05 TR: 10'da başlar, 11 tüm gün, 12'de biter
    expect(days['2026-12-10'].some(s => s.startsHere && !s.endsHere)).toBe(true);
    expect(days['2026-12-11'][0]).toMatchObject({ startsHere: false, endsHere: false });
    expect(days['2026-12-12'][0].endsHere).toBe(true);
  });
});
