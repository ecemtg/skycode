import { describe, expect, it } from 'vitest';
import * as A from 'astronomy-engine';
import { vocPeriods, monthBounds } from '@/lib/voc';
import { BEAUTY, beautyScore, moonDays } from '@/lib/beauty';

type Day = { phase: 'wax' | 'wane'; sign: number; vocMin: number };
describe('Güzellik takvimi (Aralık 2026)', () => {
  const [a, z] = monthBounds(2026, 11);
  const days = moonDays(A, 2026, 11, vocPeriods(A, a, z)) as Record<string, Day>;

  it('Ay 9 Aralık yeniayından sonra büyür, 24 Aralık dolunayından sonra küçülür', () => {
    expect(days['2026-12-08'].phase).toBe('wane');
    expect(days['2026-12-10'].phase).toBe('wax');
    expect(days['2026-12-23'].phase).toBe('wax');
    expect(days['2026-12-25'].phase).toBe('wane');
  });

  it('Ay günün tamamında boşluktaysa (11 Aralık) hiçbir iş önerilmez', () => {
    expect(days['2026-12-11'].vocMin).toBe(1440);
    for (const r of BEAUTY) expect(beautyScore(r, days['2026-12-11'])).toBe(0);
  });

  it('evre uyarsa uygun, en iyi burçtaysa "en iyi"; evre uymazsa uygun değil', () => {
    const removal = BEAUTY.find(r => r.id === 'removal')!;
    expect(beautyScore(removal, { phase: 'wane', sign: 9, vocMin: 0 })).toBe(2);
    expect(beautyScore(removal, { phase: 'wane', sign: 3, vocMin: 0 })).toBe(1);
    expect(beautyScore(removal, { phase: 'wax', sign: 9, vocMin: 0 })).toBe(0);
    expect(beautyScore(removal, { phase: 'wane', sign: 9, vocMin: 800 })).toBe(0);
  });

  it('ayın her günü hesaplanır', () => {
    expect(Object.keys(days)).toHaveLength(31);
  });
});
