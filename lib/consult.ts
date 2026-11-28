import type { Lang } from './routes';

// Danışmanlık sayfalarının içeriği. Fiyatlar demo içindir; gerçek fiyatlar belirlenince buradan değişir.
export type ConsultKey = 'birth' | 'solar' | 'synastry' | 'horary';

// Formda sorulan alanlar (e-posta ve telefon her formda var, ayrıca eklenmez)
export type InfoField =
  | 'name' | 'birthDate' | 'birthTime' | 'birthPlace' | 'livePlace'
  | 'p2Name' | 'p2BirthDate' | 'p2BirthTime' | 'p2BirthPlace' | 'relation' // sinastri: ikinci kişi
  | 'question' | 'askPlace'; // horary

// Katalog sayfasındaki filtre kategorileri (satıştan önce yeniden düzenlenebilir)
export type Category = 'personal' | 'relationship' | 'forecast';
export const CATEGORIES: Record<Category, Record<Lang, string>> = {
  personal: { tr: 'Kişisel', en: 'Personal' },
  relationship: { tr: 'İlişki', en: 'Relationship' },
  forecast: { tr: 'Öngörü', en: 'Forecast' },
};

export type Consult = {
  id: string; // n8n'e giden paket kimliği (productId)
  category: Category;
  price: number; // TL, demo
  fields: InfoField[];
  period?: boolean; // Güneş dönüşü: bu yılki doğum gününden bir sonrakine kadar olan dönem gösterilir
  text: Record<Lang, { title: string; paras: string[]; wa: string }>;
};

// WhatsApp numarası (ülke koduyla, boşluksuz). Gerçek numara gelince .env'de NEXT_PUBLIC_WHATSAPP ile değişir.
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || '905000000000';
// Sinastri ilişki türlerinin anahtarları (FORM.relations ile aynı sırada); sunucuya bunlar gider
export const RELATIONS = ['partner', 'friend', 'family', 'business'] as const;

export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const CONSULTS: Record<ConsultKey, Consult> = {
  birth: {
    id: 'skc-birth',
    category: 'personal',
    price: 15000,
    fields: ['name', 'birthDate', 'birthTime', 'birthPlace'],
    text: {
      tr: {
        title: 'Doğum Haritası Nedir?',
        paras: [
          'Doğum haritası, doğduğun an doğduğun yerden bakıldığında gökyüzünün bir fotoğrafıdır. Gezegenler senin içindeki farklı sesler gibidir: Güneş özün, Ay duyguların, Merkür zihnin, Venüs sevme biçimin, Mars harekete geçme gücün. Burçlar bu seslerin nasıl konuştuğunu, on iki ev ise hayatın hangi alanında konuştuğunu gösterir.',
          'Yorumda Güneş, Ay ve yükselen burcun birlikte nasıl bir karakter çizdiğine, gezegenlerin birbirine yaptığı açılara, hangi gezegenin güçlü hangisinin zorlandığına ve Ay düğümlerinin gösterdiği yola bakılır. Aynı gün doğan iki kişinin haritası bile saat ve yer farklıysa değişir; bu yüzden doğum saatin ne kadar kesinse yorum o kadar sana özel olur.',
        ],
        wa: 'Merhaba, doğum haritası danışmanlığı hakkında bilgi almak istiyorum.',
      },
      en: {
        title: 'What Is a Birth Chart?',
        paras: [
          'A birth chart is a snapshot of the sky at the moment you were born, seen from the place you were born. The planets are like different voices within you: the Sun your core, the Moon your feelings, Mercury your mind, Venus the way you love, Mars your drive. The signs show how each voice speaks, and the twelve houses show in which part of life it speaks.',
          'A reading looks at the character drawn by your Sun, Moon and rising sign together, the aspects the planets make to each other, which planets are strong and which struggle, and the path shown by the lunar nodes. Two people born on the same day still have different charts if the time and place differ, so the more precise your birth time, the more personal the reading.',
        ],
        wa: 'Hello, I would like to know more about the birth chart consultation.',
      },
    },
  },
  solar: {
    id: 'skc-solar',
    category: 'forecast',
    price: 12000,
    fields: ['name', 'birthDate', 'birthTime', 'birthPlace', 'livePlace'],
    period: true,
    text: {
      tr: {
        title: 'Güneş Dönüş Haritası Nedir?',
        paras: [
          'Güneş her yıl, doğduğun gün gökyüzünde durduğu noktaya tam olarak geri döner. Bu dönüş anı için çizilen haritaya güneş dönüş haritası denir. Doğum haritan hayatının tamamını anlatırken, güneş dönüş haritası bir doğum gününden diğerine uzanan bir yılın hikâyesini anlatır: o yıl hangi konuların öne çıkacağını, nerede emek vereceğini, nerede kolaylık bulacağını.',
          'Yorumda dönüş haritasının yükselen burcuna, Güneş’in o yıl hangi eve düştüğüne, Ay’ın ve öne çıkan gezegenlerin konumlarına bakılır; bunlar doğum haritanla birlikte okunur. Dönüş haritası, doğum gününü geçirdiğin yere göre değiştiği için yaşadığın yeri de soruyoruz. Yorum bir doğum gününden bir sonrakine kadar olan dönemi kapsar; doğum günün çok yakınsa önümüzdeki yıla bakılır.',
        ],
        wa: 'Merhaba, güneş dönüş haritası danışmanlığı hakkında bilgi almak istiyorum.',
      },
      en: {
        title: 'What Is a Solar Return Chart?',
        paras: [
          'Every year the Sun returns to the exact point in the sky where it stood on the day you were born. The chart drawn for that moment is called the solar return chart. While your birth chart tells the story of your whole life, the solar return tells the story of one year, from one birthday to the next: which themes come forward, where you will need to put in effort and where things will flow.',
          'The reading looks at the rising sign of the return chart, the house the Sun falls into that year, the Moon and the most prominent planets, all read together with your birth chart. Because the return chart changes with where you spend your birthday, we also ask where you live. The reading covers one birthday to the next; if your birthday is very close, we look at the year ahead.',
        ],
        wa: 'Hello, I would like to know more about the solar return consultation.',
      },
    },
  },
  synastry: {
    id: 'skc-synastry',
    category: 'relationship',
    price: 18000,
    fields: ['name', 'birthDate', 'birthTime', 'birthPlace', 'p2Name', 'p2BirthDate', 'p2BirthTime', 'p2BirthPlace', 'relation'],
    text: {
      tr: {
        title: 'Sinastri Haritası Nedir?',
        paras: [
          'Sinastri, iki kişinin doğum haritasını üst üste koyup birbirleriyle nasıl konuştuğuna bakmaktır. Birinin Venüs’ü diğerinin Mars’ına, birinin Ay’ı diğerinin Güneş’ine nasıl bir açı yapıyor? Bu temaslar, iki insan arasında neyin kendiliğinden aktığını, neyin çekim yarattığını ve neyin sürtünmeye dönüştüğünü gösterir.',
          'Yorumda iki haritanın gezegenleri arasındaki açılara, birinin gezegenlerinin diğerinin hangi evlerine düştüğüne ve ilişkinin hangi alanlarda besleyici, hangi alanlarda öğretici olduğuna bakılır. Sinastri yalnızca aşk için değil; arkadaşlık, aile ve iş ortaklığı için de okunur. Bu yüzden iki kişinin de doğum saatinin bilinmesi gerekir.',
        ],
        wa: 'Merhaba, sinastri danışmanlığı hakkında bilgi almak istiyorum.',
      },
      en: {
        title: 'What Is a Synastry Chart?',
        paras: [
          'Synastry lays two birth charts over each other to see how they speak to one another. How does one person’s Venus meet the other’s Mars, one’s Moon the other’s Sun? These contacts show what flows naturally between two people, what creates attraction and what turns into friction.',
          'The reading looks at the aspects between the planets of both charts, which houses one person’s planets fall into in the other’s chart, and where the relationship nourishes and where it teaches. Synastry is not only for love; it is also read for friendship, family and business partnerships. That is why both birth times are needed.',
        ],
        wa: 'Hello, I would like to know more about the synastry consultation.',
      },
    },
  },
  horary: {
    id: 'skc-horary',
    category: 'forecast',
    price: 8000,
    fields: ['name', 'question', 'askPlace'],
    text: {
      tr: {
        title: 'Horary (Soru Astrolojisi) Nedir?',
        paras: [
          'Horary, aklındaki soruyu sorduğun anın haritasıyla cevaplayan eski bir astroloji yöntemidir. Doğum bilgine ihtiyaç duymaz: sorunun kendisi bir doğum gibi kabul edilir ve o an, o yerden bakıldığında gökyüzü çizilir. “Bu iş olacak mı?”, “Kaybettiğim şey nerede?”, “Bu ilişki devam eder mi?” gibi net sorular için uygundur.',
          'Yorumda soruyu soran kişiyi ve sorulan konuyu temsil eden gezegenler bulunur; bu gezegenlerin birbirine yaklaşıp yaklaşmadığına, güçlü ya da zayıf olduğuna ve Ay’ın hareketine bakılır. En iyi sonuç, içten gelen ve gerçekten merak edilen tek bir soruyla alınır. Sorunun zamanı formu gönderdiğin an olarak kaydedilir.',
        ],
        wa: 'Merhaba, horary danışmanlığı hakkında bilgi almak istiyorum.',
      },
      en: {
        title: 'What Is Horary Astrology?',
        paras: [
          'Horary is an old method of astrology that answers your question with the chart of the moment you ask it. It does not need your birth details: the question itself is treated like a birth, and the sky is drawn for that moment and place. It suits clear questions such as “Will this job work out?”, “Where is the thing I lost?” or “Will this relationship last?”.',
          'The reading finds the planets that stand for the person asking and for the matter asked about, then looks at whether they are moving towards each other, how strong they are and what the Moon is doing. It works best with one sincere question you truly want answered. The time of the question is recorded as the moment you send the form.',
        ],
        wa: 'Hello, I would like to know more about the horary consultation.',
      },
    },
  },
};

// Güneş dönüşü dönemi (bir doğum gününden bir sonrakine).
// Bir sonraki doğum gününe SOLAR_MIN_MONTHS aydan fazla varsa içinde bulunulan yıl yorumlanır;
// daha az kaldıysa gelecek yıl (yaklaşan doğum gününden itibaren) yorumlanır.
export const SOLAR_MIN_MONTHS = 3;

export function solarPeriod(birthDate: string, lang: Lang, now = new Date()) {
  const [, m, d] = birthDate.split('-').map(Number);
  if (!m || !d) return '';
  // 29 Şubat doğumlular artık olmayan yıllarda 28 Şubat'ı kullanır
  const bday = (yr: number) => new Date(yr, m - 1, m === 2 && d === 29 && new Date(yr, 1, 29).getMonth() !== 1 ? 28 : d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = now.getFullYear();
  if (bday(next) < today) next++; // bu yılki doğum günü geçtiyse bir sonraki gelecek yıl
  // bugün + 3 ay; ay sonunda taşmasın (30 Kasım + 3 ay = 28 Şubat, 2 Mart değil)
  const lm = today.getMonth() + SOLAR_MIN_MONTHS;
  const limit = new Date(today.getFullYear(), lm, Math.min(today.getDate(), new Date(today.getFullYear(), lm + 1, 0).getDate()));
  const start = bday(next) > limit ? next - 1 : next;
  const fmt = new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return `${fmt.format(bday(start))} – ${fmt.format(bday(start + 1))}`;
}

export const formatPrice = (n: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(n);

// Form metinleri (dört danışmanlıkta ortak)
export const FORM = {
  tr: {
    cta: 'Danışmanlık Al', close: 'Kapat',
    name: 'Ad Soyad', birthDate: 'Doğum tarihi', birthTime: 'Doğum saati',
    birthPlace: 'Doğum yeri', birthPlacePh: 'Şehir, ülke', livePlace: 'Yaşadığın yer', period: 'Yorum dönemi',
    you: 'Senin bilgilerin', other: 'Diğer kişinin bilgileri', p2Name: 'Ad Soyad',
    relation: 'İlişki türü', relationPh: 'Seç', relations: ['Sevgili / Eş', 'Arkadaş', 'Aile', 'İş ortağı'],
    question: 'Sorun', questionPh: 'Örneğin: Bu iş görüşmesinden olumlu sonuç alacak mıyım?',
    askPlace: 'Şu an bulunduğun yer', askNote: 'Sorunun haritası, formu gönderdiğin an için çizilir.',
    contactNote: 'Talebini aldıktan sonra seninle iletişime geçeceğiz.',
    email: 'E-posta', phone: 'Telefon', phonePh: '05xx xxx xx xx',
    consentA: '', consentLink: 'KVKK Aydınlatma Metni', consentB: '’ni okudum; bilgilerimin danışmanlık için işlenmesine açık rıza veriyorum.',
    send: 'Gönder',
    or: 'Form doldurmak istemiyor musun?', waBtn: 'WhatsApp’tan yaz',
    sending: 'Gönderiliyor…',
    fail: {
      pending: 'Bu danışmanlık için henüz cevaplanmamış bir talebin var. En kısa sürede sana döneceğiz; eklemek istediğin bir şey varsa WhatsApp’tan yazabilirsin.',
      rate_limit: 'Çok kısa sürede çok fazla deneme yapıldı. Lütfen bir dakika sonra tekrar dene.',
      invalid: 'Bazı bilgiler geçersiz görünüyor, işaretli alanları kontrol et.',
      timeout: 'Talebin bize ulaşmış olabilir ama onay alamadık. Tekrar göndermeden önce birkaç dakika bekleyip e-postanı kontrol et.',
      unavailable: 'Şu an talebini iletemedik. Lütfen biraz sonra tekrar dene ya da WhatsApp’tan yaz.',
    },
    doneTitle: 'Talebin alındı ✦', doneText: 'Teşekkürler {name}. En kısa sürede seninle iletişime geçeceğiz.',
    err: {
      name: 'Adını ve soyadını yaz.', birthDate: 'Geçerli bir doğum tarihi seç.', birthTime: 'Doğum saatini gir.',
      birthPlace: 'Doğduğun şehri yaz.', livePlace: 'Yaşadığın şehri yaz.',
      p2Name: 'Diğer kişinin adını yaz.', p2BirthDate: 'Diğer kişinin doğum tarihini seç.', p2BirthTime: 'Diğer kişinin doğum saatini gir.',
      p2BirthPlace: 'Diğer kişinin doğduğu şehri yaz.', relation: 'İlişki türünü seç.',
      question: 'Sorunu biraz daha açık yaz (en az 10 karakter).', askPlace: 'Şu an bulunduğun şehri yaz.', email: 'Geçerli bir e-posta adresi yaz.', phone: 'Geçerli bir telefon numarası yaz.',
      consent: 'Devam etmek için onay gerekli.',
    },
  },
  en: {
    cta: 'Book a Consultation', close: 'Close',
    name: 'Full name', birthDate: 'Date of birth', birthTime: 'Time of birth',
    birthPlace: 'Place of birth', birthPlacePh: 'City, country', livePlace: 'Where you live', period: 'Reading period',
    you: 'Your details', other: 'The other person’s details', p2Name: 'Full name',
    relation: 'Relationship', relationPh: 'Choose', relations: ['Partner / Spouse', 'Friend', 'Family', 'Business partner'],
    question: 'Your question', questionPh: 'e.g. Will this job interview have a positive outcome?',
    askPlace: 'Where you are now', askNote: 'The chart of your question is drawn for the moment you send the form.',
    contactNote: 'We will get in touch with you once we receive your request.',
    email: 'Email', phone: 'Phone', phonePh: '+44 7xxx xxxxxx',
    consentA: 'I have read the ', consentLink: 'Data Protection Notice', consentB: ' and give my explicit consent to my data being processed for the consultation.',
    send: 'Send',
    or: 'Rather not fill in a form?', waBtn: 'Message us on WhatsApp',
    sending: 'Sending…',
    fail: {
      pending: 'You already have an unanswered request for this consultation. We will get back to you soon; if you would like to add something, message us on WhatsApp.',
      rate_limit: 'Too many attempts in a short time. Please try again in a minute.',
      invalid: 'Some details look invalid, please check the highlighted fields.',
      timeout: 'Your request may have reached us, but we could not get a confirmation. Please wait a few minutes and check your email before sending it again.',
      unavailable: 'We could not send your request right now. Please try again shortly or message us on WhatsApp.',
    },
    doneTitle: 'Request received ✦', doneText: 'Thank you {name}. We will be in touch soon.',
    err: {
      name: 'Please enter your full name.', birthDate: 'Please choose a valid date of birth.', birthTime: 'Please enter your birth time.',
      birthPlace: 'Please enter the city you were born in.', livePlace: 'Please enter the city you live in.',
      p2Name: 'Please enter the other person’s name.', p2BirthDate: 'Please choose the other person’s date of birth.', p2BirthTime: 'Please enter the other person’s birth time.',
      p2BirthPlace: 'Please enter the city the other person was born in.', relation: 'Please choose the relationship.',
      question: 'Please write your question a little more clearly (at least 10 characters).', askPlace: 'Please enter the city you are in now.', email: 'Please enter a valid email address.', phone: 'Please enter a valid phone number.',
      consent: 'Your consent is required to continue.',
    },
  },
} as const;
