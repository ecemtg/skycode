// Chiron konumu: NASA/JPL tablosundan (chiron-data.js) ara günler 4 noktalı yumuşak geçişle (Lagrange) bulunur.
// Tablo 1920–2060 arasını kapsar; dışında null döner.
import { START, STEP, LON } from './chiron-data';

export function chironLon(date) {
  const x = (date.getTime() - START) / STEP;
  const i = Math.floor(x) - 1;
  if (i < 0 || i + 3 >= LON.length) return null;
  // 360°→0° geçişinde sıçrama olmasın diye değerleri sürekli hâle getir
  const v = [LON[i]];
  for (let k = 1; k < 4; k++) {
    let d = LON[i + k] - v[k - 1];
    if (d > 180) d -= 360; if (d < -180) d += 360;
    v.push(v[k - 1] + d);
  }
  const u = x - i; // 0..3 arası; nokta 1 ile 2 arasında
  let s = 0;
  for (let k = 0; k < 4; k++) {
    let w = 1;
    for (let m = 0; m < 4; m++) if (m !== k) w *= (u - m) / (k - m);
    s += w * v[k];
  }
  return ((s % 360) + 360) % 360;
}
