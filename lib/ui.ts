import type { Lang, RouteKey } from './routes';

// Sayfa başlıkları ve açıklamaları (SEO) + henüz yapılmamış sayfalar için kısa giriş
export const PAGES: Record<RouteKey, Record<Lang, { title: string; desc: string }>> = {
  home: {
    tr: { title: 'SKYCODE · Astroloji, Doğum Haritası ve Gökyüzü Olayları', desc: 'Gezegenler, burçlar ve yaklaşan gökyüzü olayları. Doğum haritası, güneş dönüşü, sinastri ve horary danışmanlıkları.' },
    en: { title: 'SKYCODE · Astrology, Birth Charts and Sky Events', desc: 'Planets, signs and upcoming sky events. Birth chart, solar return, synastry and horary consultations.' },
  },
  consult: {
    tr: { title: 'Danışmanlıklar', desc: 'Doğum haritası, güneş dönüş haritası, sinastri ve horary: haritanın kişisel yorumu.' },
    en: { title: 'Consultations', desc: 'Birth chart, solar return, synastry and horary: a personal reading of your chart.' },
  },
  birth: {
    tr: { title: 'Doğum Haritası Yorumu', desc: 'Doğduğun andaki gökyüzü: karakterin, yeteneklerin ve bu hayattaki yolun.' },
    en: { title: 'Birth Chart Reading', desc: 'The sky at the moment you were born: your character, your gifts and your path.' },
  },
  solar: {
    tr: { title: 'Güneş Dönüş Haritası', desc: 'Bir doğum gününden diğerine, önündeki yılın ana temaları.' },
    en: { title: 'Solar Return Chart', desc: 'From one birthday to the next: the main themes of the year ahead.' },
  },
  synastry: {
    tr: { title: 'Sinastri Haritası', desc: 'İki haritayı üst üste koyar; ilişkinin uyumunu ve sınavlarını gösterir.' },
    en: { title: 'Synastry Chart', desc: 'Two charts laid over each other: the harmony and the tests of a relationship.' },
  },
  horary: {
    tr: { title: 'Horary · Soru Astrolojisi', desc: 'Aklındaki soruyu, sorduğun anın haritasıyla cevaplar.' },
    en: { title: 'Horary · Question Astrology', desc: 'Answers your question with the chart of the moment you ask it.' },
  },
  chart: {
    tr: { title: 'Ücretsiz Doğum Haritası Çıkar', desc: 'Doğum tarihini, saatini ve yerini gir; doğum haritanı, gezegen ve ev yerleşimlerini ve element puanlarını ücretsiz gör.' },
    en: { title: 'Free Birth Chart Calculator', desc: 'Enter your birth date, time and place to see your birth chart, planet and house placements and element scores for free.' },
  },
  signs: {
    tr: { title: 'Burçlar', desc: 'On iki burcun nitelikleri, elementleri ve yönetici gezegenleri.' },
    en: { title: 'Signs', desc: 'The twelve signs: their qualities, elements and ruling planets.' },
  },
  planets: {
    tr: { title: 'Gezegenler', desc: 'Güneş’ten Plüton’a gezegenlerin astrolojideki anlamları.' },
    en: { title: 'Planets', desc: 'What the planets mean in astrology, from the Sun to Pluto.' },
  },
  node: {
    tr: { title: 'Kuzey Ay Düğümü', desc: 'Ruhun bu hayattaki yönü: Kuzey Ay Düğümü nedir, haritada nasıl okunur?' },
    en: { title: 'North Node', desc: 'The direction of the soul in this life: what the North Node is and how to read it.' },
  },
  voc: {
    tr: { title: 'Ay Boşlukta Takvimi', desc: 'Ay ne zaman boşlukta? Aylık takvim, ne anlama geldiği, bu sürede neler yapılır ve neler yapılmaz.' },
    en: { title: 'Void of Course Moon Calendar', desc: 'When is the Moon void of course? A monthly calendar, what it means, and what to do and avoid.' },
  },
  beauty: {
    tr: { title: 'Güzellik Takvimi', desc: 'Ay takvimine göre saç kesimi, saç boyama, tüy alma, cilt ve tırnak bakımı için uygun günler.' },
    en: { title: 'Beauty Calendar', desc: 'Good days by the Moon for haircuts, hair colouring, hair removal, skin and nail care.' },
  },
  blog: {
    tr: { title: 'Blog Yazıları', desc: 'Retrolar, tutulmalar, burçlar ve gezegenler üzerine yazılar.' },
    en: { title: 'Blog Posts', desc: 'Articles on retrogrades, eclipses, signs and planets.' },
  },
  contact: {
    tr: { title: 'İletişim', desc: 'Sorun ya da danışmanlıklar hakkında mesaj gönder.' },
    en: { title: 'Contact', desc: 'Send a message about your question or a consultation.' },
  },
  kvkk: {
    tr: { title: 'KVKK Aydınlatma Metni', desc: 'Kişisel verilerin işlenmesine ilişkin aydınlatma metni.' },
    en: { title: 'Data Protection Notice', desc: 'Notice on the processing of personal data.' },
  },
  privacy: {
    tr: { title: 'Gizlilik Politikası', desc: 'SKYCODE gizlilik politikası.' },
    en: { title: 'Privacy Policy', desc: 'SKYCODE privacy policy.' },
  },
  cookies: {
    tr: { title: 'Çerez Politikası', desc: 'SKYCODE çerez politikası.' },
    en: { title: 'Cookie Policy', desc: 'SKYCODE cookie policy.' },
  },
};

export const UI = {
  tr: {
    soon: 'Bu sayfa hazırlanıyor.', back: 'Ana sayfaya dön',
    footTag: 'Gökyüzünün dili, senin hikâyen.',
    footConsult: 'Danışmanlıklar', footSite: 'Site', footLegal: 'Yasal',
    rights: 'Tüm hakları saklıdır.',
  },
  en: {
    soon: 'This page is being prepared.', back: 'Back to the home page',
    footTag: 'The language of the sky, your story.',
    footConsult: 'Consultations', footSite: 'Site', footLegal: 'Legal',
    rights: 'All rights reserved.',
  },
} as const;
