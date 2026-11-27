// Element puanları (ders notu: "Element ve Nitelik Analizi hesap cetveli").
// Güneş, Ay ve Yükselen 3 puan; Merkür'den Plüton'a diğer gezegenler 1 puan.
// Chiron, Kuzey Ay Düğümü, MC ve Vertex sayılmaz. Burç sırası Koç'tan: Ateş, Toprak, Hava, Su, Ateş...
export const ELEMENTS = ['fire', 'earth', 'air', 'water'];

const WEIGHT = { Sun: 3, Moon: 3, Mercury: 1, Venus: 1, Mars: 1, Jupiter: 1, Saturn: 1, Uranus: 1, Neptune: 1, Pluto: 1 };

export function elementScores(chart) {
  const score = { fire: 0, earth: 0, air: 0, water: 0 };
  const add = (lon, w) => { score[ELEMENTS[Math.floor(lon / 30) % 4]] += w; };
  add(chart.asc, 3);
  for (const p of chart.planets) if (WEIGHT[p.body]) add(p.lon, WEIGHT[p.body]);
  return score;
}
