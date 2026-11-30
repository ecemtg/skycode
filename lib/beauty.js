// Güzellik takvimi — geleneksel Ay takvimi önerileri (TASLAK, kullanıcı onayı bekliyor).
// Her iş için: Ay büyürken mi küçülürken mi (phase) ve en iyi sayılan burçlar (best, 0=Koç … 11=Balık).
// Ay boşluktayken hiçbiri önerilmez: günün yarısından fazlası boşluktaysa o gün uygun sayılmaz.
export const BEAUTY = [
  { id: 'hairGrow', sym: '✂', phase: 'wax', best: [4, 5] },   // saç kesimi: hızlı uzasın, gürleşsin — Aslan, Başak
  { id: 'hairKeep', sym: '✂', phase: 'wane', best: [4, 5] },  // saç kesimi: şekli uzun süre korusun
  { id: 'dye', sym: '◐', phase: 'wax', best: [1, 4, 6] },     // saç boyama — Boğa, Aslan, Terazi
  { id: 'removal', sym: '✦', phase: 'wane', best: [9] },      // istenmeyen tüylerden arınma — Oğlak
  { id: 'nourish', sym: '❀', phase: 'wax', best: [9] },       // besleyici cilt bakımı, maske — Oğlak
  { id: 'cleanse', sym: '◇', phase: 'wane', best: [9] },      // arındırıcı bakım, peeling — Oğlak
  { id: 'nails', sym: '◆', phase: 'wane', best: [9] },        // tırnak kesimi, bakım — Oğlak
];

const TR = 3 * 36e5;
// Ayın her günü (Türkiye saatiyle öğlen): Ay büyüyor mu, hangi burçta, gün içinde kaç dakika boşlukta
export function moonDays(A, y, m, periods) {
  const out = {}, days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  for (let d = 1; d <= days; d++) {
    const a = Date.UTC(y, m, d) - TR, noon = A.MakeTime(new Date(a + 12 * 36e5));
    const phase = A.MoonPhase(noon) < 180 ? 'wax' : 'wane'; // 0–180 yeniaydan dolunaya
    const sign = Math.floor((((A.EclipticGeoMoon(noon).lon % 360) + 360) % 360) / 30);
    let voc = 0;
    for (const p of periods) voc += Math.max(0, Math.min(+p.end, a + 864e5) - Math.max(+p.start, a));
    out[new Date(a + TR).toISOString().slice(0, 10)] = { phase, sign, vocMin: Math.round(voc / 6e4) };
  }
  return out;
}

// 0 = uygun değil, 1 = uygun, 2 = en iyi
export function beautyScore(rule, day) {
  if (!day || day.phase !== rule.phase || day.vocMin > 720) return 0;
  return rule.best.includes(day.sign) ? 2 : 1;
}
