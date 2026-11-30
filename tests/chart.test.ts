import { describe, expect, test } from 'vitest';
import * as A from 'astronomy-engine';
import { natalChart, zonedToUtc } from '@/lib/chart';
import { chironLon } from '@/lib/chiron';
import { elementScores, modeScores } from '@/lib/elements';
import { skyEvents } from '@/lib/sky';
import { counterpart } from '@/lib/routes';

type Chart = { planets: { body: string; lon: number; rx?: boolean }[]; asc: number; mc: number };

describe('yerel saat → dünya saati (saat dilimi geçmişiyle)', () => {
  test('Türkiye 1990 kışı UTC+2, 2020 yazı UTC+3', () => {
    const a = zonedToUtc('1990-12-06', '14:30', 'Europe/Istanbul');
    expect(a.utc.toISOString()).toBe('1990-12-06T12:30:00.000Z');
    expect(a.offsetHours).toBe(2);
    const b = zonedToUtc('2020-07-01', '12:00', 'Europe/Istanbul');
    expect(b.utc.toISOString()).toBe('2020-07-01T09:00:00.000Z');
    expect(b.offsetHours).toBe(3);
  });
  test('yaz saati geçişindeki olmayan ve çift saatler bozulmaz', () => {
    const gap = zonedToUtc('2021-03-14', '02:30', 'America/New_York');
    expect(Number.isNaN(gap.utc.getTime())).toBe(false);
    expect(gap.utc.toISOString()).toBe('2021-03-14T07:30:00.000Z');
    expect(zonedToUtc('2021-11-07', '01:30', 'America/New_York').utc.toISOString()).toBe('2021-11-07T05:30:00.000Z');
  });
});

describe('doğum haritası (İstanbul, 6 Aralık 1990 14:30)', () => {
  const c = natalChart(A, new Date('1990-12-06T12:30:00Z'), 41.01, 28.98, chironLon) as Chart;
  const lon = (b: string) => c.planets.find((p) => p.body === b)!;
  test('Güneş 14° Yay, Mars geri gidiyor (kayıtlı değerler)', () => {
    expect(lon('Sun').lon).toBeCloseTo(254.12, 1);
    expect(lon('Mars').lon).toBeCloseTo(62.1, 0);
    expect(lon('Mars').rx).toBe(true);
    expect(c.asc).toBeCloseTo(35.85, 0);
    expect(c.mc).toBeCloseTo(289.88, 0);
  });
  test('gezegenler Güneş ile aynı çerçevede (tarihin ekliptiği, fazladan presesyon yok)', () => {
    // Ecliptic(GeoVector(Sun)) ile SunPosition aynı çıkıyorsa Ecliptic() zaten tarihin ekliptiğidir;
    // eskiden üstüne presesyon ekleniyordu → gezegenler ~0,37° (2026) kayıyordu
    const t = A.MakeTime(new Date('1990-12-06T12:30:00Z'));
    expect(A.Ecliptic(A.GeoVector(A.Body.Sun, t, true)).elon).toBeCloseTo(A.SunPosition(t).elon, 2);
    expect(lon('Mars').lon).toBeCloseTo(A.Ecliptic(A.GeoVector(A.Body.Mars, t, true)).elon, 4);
  });
  test('element ve nitelik toplamı 18 (MC dahil)', () => {
    expect(elementScores(c)).toEqual({ fire: 8, earth: 8, air: 1, water: 1 });
    expect(modeScores(c)).toEqual({ cardinal: 5, fixed: 8, mutable: 5 });
  });
  test('her açı 0–360 arasında', () => {
    for (const p of c.planets) { expect(p.lon).toBeGreaterThanOrEqual(0); expect(p.lon).toBeLessThan(360); }
  });
});

describe('Chiron tablosu (1920–2060)', () => {
  test('tablo noktasında birebir, dışında yok', () => {
    expect(chironLon(new Date(Date.UTC(1920, 0, 11)))).toBeCloseTo(2.809, 3);
    expect(chironLon(new Date(Date.UTC(1919, 0, 1)))).toBeNull();
    expect(chironLon(new Date(Date.UTC(2061, 0, 1)))).toBeNull();
  });
  test('aralıktaki her değer 0–360', () => {
    for (let y = 1921; y < 2060; y += 7) {
      const v = chironLon(new Date(Date.UTC(y, 5, 15)))!;
      expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThan(360);
    }
  });
});

describe('yaklaşan gökyüzü olayları', () => {
  const now = new Date('2026-11-28T12:00:00Z');
  const ev = skyEvents(A, now, 200) as { type: string; date: Date; sign: number }[];
  test('sıralı ve hepsi önümüzdeki 200 gün içinde', () => {
    for (let i = 1; i < ev.length; i++) expect(+ev[i].date).toBeGreaterThanOrEqual(+ev[i - 1].date);
    for (const e of ev) { expect(+e.date).toBeGreaterThanOrEqual(+now); expect(+e.date).toBeLessThan(+now + 200 * 864e5); }
  });
  test('tek bir yeniay/dolunay ve tek bir Güneş burç geçişi', () => {
    const moon = ev.filter((e) => e.type === 'newMoon' || e.type === 'fullMoon');
    expect(moon).toHaveLength(1);
    expect(moon[0].type).toBe('newMoon');
    expect(moon[0].date.toISOString().slice(0, 10)).toBe('2026-12-09');
    const ing = ev.filter((e) => e.type === 'sunIngress');
    expect(ing).toHaveLength(1);
    expect(ing[0].sign).toBe(9); // Oğlak
    expect(ing[0].date.toISOString().slice(0, 10)).toBe('2026-12-21');
  });
});

describe('dil değiştirince aynı sayfanın karşılığı', () => {
  test('burç, gezegen ve sabit sayfalar', () => {
    expect(counterpart('/burclar/koc', 'en')).toBe('/en/signs/aries');
    expect(counterpart('/en/planets/sun/', 'tr')).toBe('/gezegenler/gunes');
    expect(counterpart('/iletisim', 'en')).toBe('/en/contact');
    expect(counterpart('/kvkk', 'en')).toBe('/en/data-protection');
  });
  test('bilinmeyen adres ana sayfaya gider', () => {
    expect(counterpart('/yok-boyle-sayfa', 'en')).toBe('/en');
    expect(counterpart('/burclar/xyz', 'tr')).toBe('/');
  });
});
