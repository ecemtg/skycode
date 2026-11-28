import { describe, expect, test } from 'vitest';
import { elementScores, modeScores } from '@/lib/elements';

// Ders kuralı (21. ders): Güneş, Ay, ASC 3 puan; Merkür–Plüton 1 puan; MC 1 puan → toplam 18.
// Chiron, Kuzey Ay Düğümü ve Vertex sayılmaz.
const BODIES = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
// Burç başına 30°: 15 = Koç (ateş, öncü), 45 = Boğa (toprak, sabit), 75 = İkizler (hava, değişken), 105 = Yengeç (su, öncü), 135 = Aslan (ateş, sabit)
const chart = (lons: Record<string, number>, asc: number, mc: number) => ({
  asc, mc, planets: [...BODIES.map((b) => ({ body: b, lon: lons[b] ?? 45 })), { body: 'Chiron', lon: 15 }, { body: 'NorthNode', lon: 15 }],
});
const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);

describe('element ve nitelik puanları', () => {
  test('toplam her zaman 18 (element de nitelik de)', () => {
    const c = chart({}, 105, 75);
    expect(sum(elementScores(c))).toBe(18);
    expect(sum(modeScores(c))).toBe(18);
  });
  test('MC 1 puan alır: MC ateş burcundaysa ateş 1 olur', () => {
    // Tüm gezegenler Boğa'da (toprak), ASC Yengeç'te (su), MC Aslan'da (ateş)
    const e = elementScores(chart({}, 105, 135));
    expect(e).toEqual({ fire: 1, earth: 14, air: 0, water: 3 });
  });
  test('Chiron ve Kuzey Ay Düğümü sayılmaz', () => {
    const e = elementScores(chart({}, 105, 75)); // Chiron ve Düğüm Koç'ta (ateş)
    expect(e.fire).toBe(0);
  });
  test('Güneş, Ay ve ASC 3, diğerleri 1 puan', () => {
    const e = elementScores(chart({ Sun: 15, Moon: 135, Mercury: 75 }, 105, 45));
    // ateş: Güneş 3 + Ay 3 = 6; hava: Merkür 1; su: ASC 3; toprak: 7 gezegen + MC = 8
    expect(e).toEqual({ fire: 6, earth: 8, air: 1, water: 3 });
  });
  test('nitelik: MC Aslan (sabit) 1 puan ekler', () => {
    const m = modeScores(chart({}, 105, 135)); // gezegenler Boğa (sabit), ASC Yengeç (öncü), MC Aslan (sabit)
    expect(m).toEqual({ cardinal: 3, fixed: 15, mutable: 0 });
  });
});
