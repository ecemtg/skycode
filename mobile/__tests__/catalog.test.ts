import { catalogList, cardText } from '@/catalog';

describe('katalog filtresi', () => {
  test('Tümü: 4 danışmanlık, sitedeki sırayla', () => {
    expect(catalogList('all')).toEqual(['birth', 'solar', 'synastry', 'horary']);
  });
  test('İlişki: yalnız Sinastri', () => {
    expect(catalogList('relationship')).toEqual(['synastry']);
  });
  test('Öngörü: Güneş Dönüşü ve Horary', () => {
    expect(catalogList('forecast')).toEqual(['solar', 'horary']);
  });
  test('Kişisel: Doğum Haritası', () => {
    expect(catalogList('personal')).toEqual(['birth']);
  });
});

describe('kart metinleri sitedekiyle aynı', () => {
  test('başlık, kategori ve fiyat', () => {
    const c = cardText('birth', 'tr');
    expect(c.title).toBe('Doğum Haritası Yorumu');
    expect(c.tag).toBe('Kişisel');
    expect(c.price).toMatch(/15\.000/);
    expect(c.desc.length).toBeGreaterThan(10);
  });
  test('İngilizce', () => {
    expect(cardText('synastry', 'en').title).toBe('Synastry Chart');
    expect(cardText('synastry', 'en').tag).toBe('Relationship');
  });
});
