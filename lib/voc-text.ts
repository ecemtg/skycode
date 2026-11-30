import type { Lang } from './routes';

// Ay Boşlukta takvimi ve sayfası metinleri (TASLAK — kullanıcı onayı bekliyor)
export const VOC_TEXT: Record<Lang, {
  calTitle: string; calHint: string; allDay: string; open: string;
  week: string[]; prev: string; next: string;
  nowIn: (end: string, sign: string) => string; nowOut: (start: string) => string;
  whatTitle: string; what: string[];
  dosTitle: string; dos: string[]; dontsTitle: string; donts: string[]; note: string;
  tableTitle: string; cols: [string, string, string, string]; dur: (h: number, m: number) => string;
  method: string; empty: string; err: string;
  beautyHint: string; best: string; good: string; beautyOpen: string; vocAfter: (t: string) => string; vocBefore: (t: string) => string; vocBetween: (a: string, b: string) => string;
  beautyTitle: string; beautyIntro: string; beautyNote: string; wax: string; wane: string;
  beauty: Record<string, { n: string; why: string }>; ruleCols: [string, string, string];
}> = {
  tr: {
    calTitle: 'Ay Boşlukta Takvimi',
    calHint: 'İşaretli günlerde Ay bir süre boşlukta. Ayrıntı için bir güne dokun.',
    allDay: 'tüm gün', open: 'Ay boşlukta ne demek, neler yapılır? →',
    week: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'], prev: 'Önceki ay', next: 'Sonraki ay',
    nowIn: (end, sign) => `Şu an Ay boşlukta · ${end}'de Ay ${sign} burcuna geçince bitiyor`,
    nowOut: (start) => `Şu an Ay boşlukta değil · sonraki boşluk: ${start}`,
    whatTitle: 'Ay boşlukta ne demek?',
    what: [
      'Ay yaklaşık iki buçuk günde bir burç değiştirir. Bir burçtaki yolculuğunun sonuna doğru, o burçtan çıkmadan önce gezegenlerle son büyük açısını yapar. Bu son açıdan yeni burca girene kadar geçen süreye “Ay boşlukta” denir. Bu süre birkaç dakika da sürebilir, iki güne yakın da.',
      'Ay gündelik hayatı, duyguları ve olayların akışını anlatır. Boşluktayken hiçbir gezegenle bağ kurmadığı için, bu sürede başlayan işlerin beklenen sonucu vermediği, havada kaldığı kabul edilir. Klasik soru astrolojisinde (horary) de Ay boşluktaysa, sorulan konudan “bir şey çıkmayacağı” söylenir.',
    ],
    dosTitle: 'Neler yapılır?',
    dos: ['Dinlenmek, uyumak, yavaşlamak', 'Meditasyon, dua, iç gözlem', 'Yarım kalan işleri bitirmek', 'Temizlik, düzen, ayıklama', 'Alışılmış, rutin işler', 'Okumak, araştırmak, karar vermeden düşünmek'],
    dontsTitle: 'Neler yapılmaz?',
    donts: ['Yeni bir işe ya da projeye başlamak', 'Sözleşme ya da önemli bir belge imzalamak', 'Büyük alışveriş (ev, araba, pahalı eşya)', 'İş görüşmesi, önemli toplantı, ilk buluşma', 'Önemli bir karar vermek', 'Açılış, lansman, yayına çıkış'],
    note: 'Bunlar yasak değil, zamanlama önerisi. Ertelenemeyecek bir iş varsa yapılır; mümkünse önemli başlangıçlar Ay yeni burca girdikten sonraya bırakılır.',
    tableTitle: 'Boşluk dönemleri',
    cols: ['Başlangıç', 'Bitiş', 'Süre', 'Ay’ın gireceği burç'],
    dur: (h, m) => (h ? `${h} sa ` : '') + `${m} dk`,
    method: 'Modern yöntemle hesaplanmıştır: Ay’ın Güneş, Merkür, Venüs, Mars, Jüpiter, Satürn, Uranüs, Neptün ve Plüton ile yaptığı kavuşum, altmışlık, kare, üçgen ve karşıt açılar sayılır. Saatler Türkiye saatiyle.',
    empty: 'Hesaplanıyor…', err: 'Takvim hesaplanamadı. Sayfayı yenileyip tekrar dene.',
    beautyHint: 'Bir iş seç; uygun günler parlar, en iyi günlerde ★ var.',
    best: 'en iyi', good: 'uygun', beautyOpen: 'Güzellik takvimi nasıl hesaplanıyor? →',
    vocAfter: t => `${t} sonrası olmaz`, vocBefore: t => `${t} öncesi olmaz`, vocBetween: (a, b) => `${a}–${b} olmaz`,
    beautyTitle: 'Güzellik Takvimi',
    beautyIntro: 'Geleneksel Ay takvimine göre, Ay büyürken (yeniaydan dolunaya) yapılan şey çoğalır, güçlenir; Ay küçülürken (dolunaydan yeniaya) yapılan şey azalır, yavaşlar. Ay’ın bulunduğu burç da bazı işler için ayrıca uygun sayılır. Ay boşluktayken hiçbiri önerilmez.',
    beautyNote: 'Bunlar geleneksel Ay takvimi önerileridir; tıbbi ya da bilimsel bir iddia taşımaz.',
    wax: 'Büyüyen Ay', wane: 'Küçülen Ay',
    ruleCols: ['İş', 'Ay', 'En iyi burçlar'],
    beauty: {
      hairGrow: { n: 'Saç kesimi · uzasın', why: 'Saçın hızlı uzaması, gürleşmesi için' },
      hairKeep: { n: 'Saç kesimi · şekil korusun', why: 'Kesimin şeklini uzun süre koruması için' },
      dye: { n: 'Saç boyama', why: 'Rengin iyi tutması için' },
      removal: { n: 'Tüy alma', why: 'Ağda, epilasyon: tüylerin geç ve seyrek çıkması için' },
      nourish: { n: 'Besleyici bakım', why: 'Nemlendirici maske, besleyici kür' },
      cleanse: { n: 'Arındırıcı bakım', why: 'Peeling, derin temizlik' },
      nails: { n: 'Tırnak', why: 'Tırnak kesimi ve bakımı: daha sağlam, yavaş uzasın' },
    },
  },
  en: {
    calTitle: 'Void of Course Moon Calendar',
    calHint: 'On marked days the Moon is void of course for a while. Tap a day for details.',
    allDay: 'all day', open: 'What it means, what to do and avoid →',
    week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], prev: 'Previous month', next: 'Next month',
    nowIn: (end, sign) => `The Moon is void of course now · ends ${end} when the Moon enters ${sign}`,
    nowOut: (start) => `The Moon is not void of course now · next void: ${start}`,
    whatTitle: 'What does void of course mean?',
    what: [
      'The Moon changes sign about every two and a half days. Near the end of its journey through a sign, it makes its last major aspect to a planet before leaving. The time from that last aspect until it enters the next sign is called the void of course Moon. It can last a few minutes or close to two days.',
      'The Moon describes daily life, feelings and the flow of events. While void it makes no connection with any planet, so things begun in this window are said not to turn out as expected, to be left hanging. In classical question astrology (horary), a void Moon is read as “nothing will come of the matter.”',
    ],
    dosTitle: 'Good for',
    dos: ['Resting, sleeping, slowing down', 'Meditation, prayer, reflection', 'Finishing what is half done', 'Cleaning, tidying, clearing out', 'Familiar, routine tasks', 'Reading, research, thinking without deciding'],
    dontsTitle: 'Better to avoid',
    donts: ['Starting a new job or project', 'Signing a contract or important document', 'Big purchases (home, car, expensive items)', 'Job interviews, key meetings, first dates', 'Making an important decision', 'Openings, launches, going live'],
    note: 'These are timing suggestions, not rules. If something cannot wait, do it; when possible, leave important beginnings until the Moon has entered the next sign.',
    tableTitle: 'Void periods',
    cols: ['Starts', 'Ends', 'Length', 'Moon enters'],
    dur: (h, m) => (h ? `${h} h ` : '') + `${m} min`,
    method: 'Calculated with the modern method: the Moon’s conjunction, sextile, square, trine and opposition to the Sun, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto are counted. Times are in Turkey time (UTC+3).',
    empty: 'Calculating…', err: 'The calendar could not be calculated. Refresh the page and try again.',
    beautyHint: 'Pick an activity; suitable days light up, the best days have a ★.',
    best: 'best', good: 'suitable', beautyOpen: 'How is the beauty calendar worked out? →',
    vocAfter: t => `not after ${t}`, vocBefore: t => `not before ${t}`, vocBetween: (a, b) => `not ${a}–${b}`,
    beautyTitle: 'Beauty Calendar',
    beautyIntro: 'In the traditional Moon calendar, what is done while the Moon is waxing (new to full) grows and strengthens; what is done while it is waning (full to new) lessens and slows. The sign the Moon is in is also considered good for certain tasks. Nothing is recommended while the Moon is void of course.',
    beautyNote: 'These are traditional Moon calendar suggestions, not medical or scientific claims.',
    wax: 'Waxing Moon', wane: 'Waning Moon',
    ruleCols: ['Activity', 'Moon', 'Best signs'],
    beauty: {
      hairGrow: { n: 'Haircut · to grow', why: 'For faster, fuller growth' },
      hairKeep: { n: 'Haircut · to keep shape', why: 'For a cut that holds its shape longer' },
      dye: { n: 'Hair colouring', why: 'For colour that takes well' },
      removal: { n: 'Hair removal', why: 'Waxing, epilation: for slower, sparser regrowth' },
      nourish: { n: 'Nourishing care', why: 'Moisturising masks, nourishing treatments' },
      cleanse: { n: 'Cleansing care', why: 'Peeling, deep cleansing' },
      nails: { n: 'Nails', why: 'Cutting and care: stronger, slower-growing nails' },
    },
  },
};
