// Element ve nitelik puanları (ders notu: "Element ve Nitelik Analizi hesap cetveli" + 21. ders:
// "Ay Güneş 3 puan, diğer 8 gezegen 1 puan, ASC 3 puan, MC 1 puan. Toplam skorumuz 18 puandı.").
// Güneş, Ay ve Yükselen 3 puan; Merkür'den Plüton'a diğer gezegenler ve MC 1 puan → toplam 18.
// Chiron, Kuzey Ay Düğümü ve Vertex sayılmaz.
// Burç sırası Koç'tan: element Ateş, Toprak, Hava, Su...; nitelik Öncü, Sabit, Değişken...
export const ELEMENTS = ['fire', 'earth', 'air', 'water'];
export const MODES = ['cardinal', 'fixed', 'mutable'];

const WEIGHT = { Sun: 3, Moon: 3, Mercury: 1, Venus: 1, Mars: 1, Jupiter: 1, Saturn: 1, Uranus: 1, Neptune: 1, Pluto: 1 };

function score(chart, keys) {
  const s = Object.fromEntries(keys.map(k => [k, 0]));
  const add = (lon, w) => { s[keys[Math.floor(lon / 30) % keys.length]] += w; };
  add(chart.asc, 3);
  add(chart.mc, 1);
  for (const p of chart.planets) if (WEIGHT[p.body]) add(p.lon, WEIGHT[p.body]);
  return s;
}

export const elementScores = chart => score(chart, ELEMENTS);
export const modeScores = chart => score(chart, MODES);
