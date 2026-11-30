// Doğum haritası hesabı (DENEME — doğruluğu henüz Astro.com ile karşılaştırılmadı).
// Astronomy Engine (A) ile: gezegen boylamları, yükselen, MC, Vertex, Placidus evleri, gerçek Kuzey Ay Düğümü, majör açılar.
// Chiron NASA/JPL tablosundan gelir (chiron.js), dışarıdan fonksiyon olarak verilir.
const R = Math.PI / 180;
const sin = x => Math.sin(x * R), cos = x => Math.cos(x * R), tan = x => Math.tan(x * R);
const atan2 = (y, x) => Math.atan2(y, x) / R;
const norm = x => ((x % 360) + 360) % 360;

export const BODIES = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron', 'Node'];

// Bir saat dilimindeki yerel saati (ör. 1990-12-06 14:30, Europe/Istanbul) dünya saatine çevirir.
// Tarayıcının saat dilimi veritabanı geçmiş yaz saati değişikliklerini bilir.
export function zonedToUtc(dateStr, timeStr, tz) {
  const [y, mo, d] = dateStr.split('-').map(Number), [h, mi] = timeStr.split(':').map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
  const offset = ms => {
    const p = Object.fromEntries(fmt.formatToParts(new Date(ms)).map(x => [x.type, +x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms;
  };
  let utc = wall;
  for (let i = 0; i < 3; i++) utc = wall - offset(utc);
  return { utc: new Date(utc), offsetHours: offset(utc) / 36e5 };
}

export function natalChart(A, date, lat, lon, chiron) {
  const t = A.MakeTime(date);
  const T = t.tt / 36525; // J2000'den beri yüzyıl
  const prec = 0.013969 * ((date.getTime() - 946728000000) / 31557600000); // J2000 → tarihin ekinoksu; yalnız Ay düğümü için (J2000 ekliptiğinde hesaplanıyor). Gezegenlerde Ecliptic() zaten tarihin ekliptiği
  const j = (b, d) => A.Ecliptic(A.GeoVector(A.Body[b], A.MakeTime(d), true)).elon;
  const later = new Date(date.getTime() + 36e5);

  const planets = BODIES.map(b => {
    let l, rx = false;
    if (b === 'Chiron') {
      l = chiron ? chiron(date) : null;
      if (l === null) return null; // tablo dışında (1920 öncesi / 2060 sonrası)
      let x = chiron(new Date(date.getTime() + 864e5)) - l; if (x > 180) x -= 360; if (x < -180) x += 360; rx = x < 0;
    }
    else if (b === 'Sun') l = A.SunPosition(t).elon;
    else if (b === 'Moon') l = A.EclipticGeoMoon(t).lon;
    else if (b === 'Node') { // gerçek (true) düğüm: Ay'ın yörünge düzleminin ekliptiği kestiği nokta
      const s = A.RotateState(A.Rotation_EQJ_ECL(), A.GeoMoonState(t));
      l = atan2(s.y * s.vz - s.z * s.vy, -(s.z * s.vx - s.x * s.vz)) + prec;
      rx = true;
    }
    else {
      l = j(b, date); // Ecliptic() zaten tarihin ekliptiği (astronomy-engine 2.1+), presesyon eklenmez
      let x = j(b, later) - j(b, date); if (x > 180) x -= 360; if (x < -180) x += 360; rx = x < 0;
    }
    return { body: b, lon: norm(l), rx };
  }).filter(Boolean);

  // Yükselen, MC ve Placidus evleri
  const eps = 23.439291 - 0.0130042 * T; // ekliptik eğikliği
  const ramc = norm(A.SiderealTime(t) * 15 + lon);
  const mc = norm(atan2(sin(ramc), cos(ramc) * cos(eps)));
  const ascOf = (r, la) => norm(atan2(cos(r), -(sin(r) * cos(eps) + tan(la) * sin(eps))));
  const asc = ascOf(ramc, lat);
  // Vertex: ilk dikey dairenin ekliptiği batıda kestiği nokta (IC'nin RAMC'si + eş enlem ile yükselen hesabı)
  let vertex = ascOf(ramc + 180, 90 - lat);
  if (norm(vertex - asc) < 90 || norm(asc - vertex) < 90) vertex = norm(vertex + 180); // batı yarısında kalmalı
  const raToLon = ra => norm(atan2(sin(ra), cos(ra) * cos(eps)));
  const dsa = l => { // ekliptik noktasının gündüz yarı yayı (derece)
    const dec = Math.asin(sin(eps) * sin(l)) / R;
    return Math.acos(Math.max(-1, Math.min(1, -tan(lat) * tan(dec)))) / R;
  };
  const placidus = (f, above) => {
    let l = raToLon(ramc + (above ? f * 90 : 180 - f * 90));
    for (let i = 0; i < 30; i++) {
      const d = dsa(l);
      l = raToLon(above ? ramc + f * d : ramc + 180 - f * (180 - d));
    }
    return l;
  };
  const h11 = placidus(1 / 3, true), h12 = placidus(2 / 3, true), h2 = placidus(2 / 3, false), h3 = placidus(1 / 3, false);
  const houses = [asc, h2, h3, norm(mc + 180), norm(h11 + 180), norm(h12 + 180), norm(asc + 180), norm(h2 + 180), norm(h3 + 180), mc, h11, h12];

  const houseOf = l => {
    for (let i = 0; i < 12; i++) {
      const a = houses[i], b = houses[(i + 1) % 12];
      if (norm(l - a) < norm(b - a)) return i + 1;
    }
    return 1;
  };
  planets.forEach(p => { p.house = houseOf(p.lon); });

  // Majör açılar (düğüm hariç)
  const ASP = [['conj', 0, 8], ['sext', 60, 5], ['square', 90, 7], ['trine', 120, 7], ['opp', 180, 8]];
  const aspects = [];
  const pl = planets.filter(p => p.body !== 'Node' && p.body !== 'Chiron');
  for (let a = 0; a < pl.length; a++) for (let b = a + 1; b < pl.length; b++) {
    let d = Math.abs(pl[a].lon - pl[b].lon); if (d > 180) d = 360 - d;
    for (const [type, angle, orb] of ASP) if (Math.abs(d - angle) <= orb) aspects.push({ a: pl[a].body, b: pl[b].body, type, orb: Math.abs(d - angle) });
  }

  return { planets, houses, asc, mc, vertex, vertexHouse: houseOf(vertex), aspects };
}
