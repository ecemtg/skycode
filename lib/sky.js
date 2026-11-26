// Gökyüzü olayları: Astronomy Engine ile tarayıcıda hesaplanır
export function skyEvents(A, now, days){
  const t0 = A.MakeTime(now), end = now.getTime() + days * 864e5, ev = [];
  const prec = d => 0.013969 * ((d.getTime() - 946728000000) / 31557600000); // J2000 → tarihin ekinoksu
  const PL = ['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
  const lonJ = (b, d) => A.Ecliptic(A.GeoVector(A.Body[b], A.MakeTime(d), true)).elon;
  const lon = (b, d) => b === 'Sun' ? A.SunPosition(A.MakeTime(d)).elon : b === 'Moon' ? A.EclipticGeoMoon(A.MakeTime(d)).lon : (lonJ(b, d) + prec(d)) % 360;
  const dl = (b, d) => { let x = lonJ(b, new Date(d.getTime() + 36e5)) - lonJ(b, d); if (x > 180) x -= 360; if (x < -180) x += 360; return x; };
  const sign = l => Math.floor(((l % 360) + 360) % 360 / 30);
  // retro duruşları
  for (const b of PL) {
    let prev = dl(b, now);
    for (let k = 2; k <= days; k += 2) {
      const d = new Date(now.getTime() + k * 864e5), cur = dl(b, d);
      if ((prev > 0) !== (cur > 0)) {
        let lo = d.getTime() - 2 * 864e5, hi = d.getTime();
        for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if ((dl(b, new Date(mid)) > 0) === (prev > 0)) lo = mid; else hi = mid; }
        const at = new Date(hi);
        ev.push({ type: prev > 0 ? 'rx' : 'direct', body: b, date: at, sign: sign(lon(b, at)) });
      }
      prev = cur;
    }
  }
  // tutulmalar
  let le = A.SearchLunarEclipse(t0);
  while (le.peak.date.getTime() < end) { ev.push({ type: 'lunarEcl', kind: le.kind, date: le.peak.date, sign: sign(lon('Moon', le.peak.date)) }); le = A.NextLunarEclipse(le.peak); }
  let se = A.SearchGlobalSolarEclipse(t0);
  while (se.peak.date.getTime() < end) { ev.push({ type: 'solarEcl', kind: se.kind, date: se.peak.date, sign: sign(lon('Sun', se.peak.date)) }); se = A.NextGlobalSolarEclipse(se.peak); }
  // en yakın yeniay/dolunay (tutulmayla çakışmayan)
  let mq = A.SearchMoonQuarter(t0), lun = null;
  for (let i = 0; i < 8 && !lun; i++) {
    if (mq.quarter === 0 || mq.quarter === 2) {
      const d = mq.time.date;
      if (!ev.some(e => (e.type === 'lunarEcl' || e.type === 'solarEcl') && Math.abs(e.date - d) < 2 * 864e5))
        lun = { type: mq.quarter === 0 ? 'newMoon' : 'fullMoon', date: d, sign: sign(lon(mq.quarter === 0 ? 'Sun' : 'Moon', d)) };
    }
    mq = A.NextMoonQuarter(mq);
  }
  if (lun) ev.push(lun);
  // Güneş'in bir sonraki burç geçişi
  const sl = A.SunPosition(t0).elon, tgt = (Math.floor(sl / 30) + 1) * 30 % 360, ing = A.SearchSunLongitude(tgt, t0, 40);
  if (ing) ev.push({ type: 'sunIngress', date: ing.date, sign: tgt / 30 });
  return ev.filter(e => e.date.getTime() >= now.getTime() && e.date.getTime() < end).sort((a, b) => a.date - b.date);
}
// Şu an gökyüzü: gezegen, burç, derece, retro mu
export function skyNow(A, now){
  const out = [];
  for (const b of ['Sun','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto']) {
    const t = A.MakeTime(now);
    let l, rx = false;
    if (b === 'Sun') l = A.SunPosition(t).elon;
    else if (b === 'Moon') l = A.EclipticGeoMoon(t).lon;
    else {
      const j = d => A.Ecliptic(A.GeoVector(A.Body[b], A.MakeTime(d), true)).elon;
      l = (j(now) + 0.013969 * ((now.getTime() - 946728000000) / 31557600000)) % 360;
      let x = j(new Date(now.getTime() + 36e5)) - j(now); if (x > 180) x -= 360; if (x < -180) x += 360; rx = x < 0;
    }
    l = ((l % 360) + 360) % 360;
    out.push({ body: b, sign: Math.floor(l / 30), deg: Math.floor(l % 30), rx });
  }
  return out;
}
