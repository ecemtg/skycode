// Ay boşlukta (void of course) dönemleri — modern yöntem.
// Ay, burcundan çıkmadan önce bir gök cismiyle yaptığı SON büyük açıdan (kavuşum, altmışlık, kare, üçgen, karşıt)
// sonra boşluğa girer; yeni burca girdiği an boşluk biter. Sayılanlar: Güneş … Plüton (Uranüs, Neptün, Plüton dahil).
export const VOC_BODIES = ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const ASPECTS = [0, 60, 90, 120, 180, 240, 270, 300]; // Ay − gezegen farkı (derece)
const H = 36e5;

const norm = x => ((x % 360) + 360) % 360;
// Tarihin ekinoksuna göre boylam. Not: astronomy-engine 2.1+ Ecliptic() zaten tarihin ekliptiğini verir,
// üstüne presesyon eklenmez (eklenirse gezegenler ~0,37° ileri kayar; Cafe Astrology karşılaştırmasıyla doğrulandı).
function lon(A, b, t) {
  const at = A.MakeTime(new Date(t));
  if (b === 'Moon') return norm(A.EclipticGeoMoon(at).lon);
  if (b === 'Sun') return norm(A.SunPosition(at).elon);
  return norm(A.Ecliptic(A.GeoVector(A.Body[b], at, true)).elon);
}

// [from, to] arasında Ay'ın burç değiştirdiği anlar: { t, sign } (sign = girdiği burç 0..11)
function ingresses(A, from, to) {
  const out = [], step = 2 * H;
  let pt = from, ps = Math.floor(lon(A, 'Moon', from) / 30);
  for (let t = from + step; t <= to + step; t += step) {
    const s = Math.floor(lon(A, 'Moon', t) / 30);
    if (s !== ps) {
      let lo = pt, hi = t;
      for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (Math.floor(lon(A, 'Moon', m) / 30) === ps) lo = m; else hi = m; }
      out.push({ t: hi, sign: s });
      ps = s;
    }
    pt = t;
  }
  return out;
}

// Ay ile gezegen arasındaki fark, [a, b] aralığında hangi açı değerlerinden geçti? Son geçişin anı.
// Ay her zaman gezegenlerden hızlı (günde ~12–15°) → fark sürekli artar.
function lastAspect(A, b, a, z) {
  const step = H;
  let best = null, pt = a, pd = norm(lon(A, 'Moon', a) - lon(A, b, a));
  for (let t = Math.min(a + step, z); ; t = Math.min(t + step, z)) {
    const d = norm(lon(A, 'Moon', t) - lon(A, b, t));
    for (const asp of ASPECTS) {
      // pd → d ileri giderken asp'tan geçti mi (360 sarmasını hesaba katarak)
      const span = norm(d - pd), off = norm(asp - pd);
      if (off > 0 && off <= span) {
        let lo = pt, hi = t;
        for (let i = 0; i < 20; i++) {
          const m = (lo + hi) / 2, dm = norm(lon(A, 'Moon', m) - lon(A, b, m));
          if (norm(asp - pd) <= norm(dm - pd)) hi = m; else lo = m;
        }
        if (!best || hi > best.t) best = { t: hi, body: b, aspect: asp > 180 ? 360 - asp : asp };
      }
    }
    if (t >= z) break;
    pt = t; pd = d;
  }
  return best;
}

// [from, to] ile kesişen boşluk dönemleri: { start, end, sign (girilecek burç), body, aspect }
export function vocPeriods(A, from, to) {
  const ing = ingresses(A, from - 4 * 864e5, to + 4 * 864e5), out = [];
  for (let i = 1; i < ing.length; i++) {
    const a = ing[i - 1].t, z = ing[i].t;
    let last = null;
    for (const b of VOC_BODIES) {
      const x = lastAspect(A, b, a, z);
      if (x && (!last || x.t > last.t)) last = x;
    }
    const start = last ? last.t : a;
    if (z > from && start < to) out.push({ start: new Date(start), end: new Date(z), sign: ing[i].sign, body: last?.body, aspect: last?.aspect });
  }
  return out;
}

// Türkiye saati (2016'dan beri yaz saati yok, sabit UTC+3) ile ay ve gün sınırları
const TR = 3 * 36e5;
export const monthBounds = (y, m) => [Date.UTC(y, m, 1) - TR, Date.UTC(y, m + 1, 1) - TR];
export const dayKey = t => new Date(t + TR).toISOString().slice(0, 10); // YYYY-AA-GG (Türkiye günü)
export function trNow() { const d = new Date(Date.now() + TR); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; }

// Ayın her günü için o güne düşen boşluk parçaları: { 'YYYY-AA-GG': [{ from, to, startsHere, endsHere }] }
export function vocByDay(periods, y, m) {
  const out = {}, days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  for (let d = 1; d <= days; d++) {
    const a = Date.UTC(y, m, d) - TR, z = a + 864e5, list = [];
    for (const p of periods) {
      const s = +p.start, e = +p.end;
      if (s < z && e > a) list.push({ from: Math.max(s, a), to: Math.min(e, z), startsHere: s >= a, endsHere: e <= z });
    }
    if (list.length) out[dayKey(a)] = list;
  }
  return out;
}
