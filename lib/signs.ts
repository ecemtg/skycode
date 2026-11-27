import type { Lang } from './routes';

// Burçlar sayfasının içeriği. Kaynak: ders notu "BURÇLAR TEMEL" (cümleler yeniden yazıldı, sağlık ve ezoterik kısımlar alınmadı).
// Her burç: adres parçası (TR/EN), sembol, tarih, element, nitelik, yönetici gezegen ve 4 paragraf
// (özü · haritadaki anlamı · dengesini kaybettiğinde · öğrenmesi gerekenler).

type Text = { name: string; dates: string; ruler: string; body: [string, string, string, string] };
export type Element = 'fire' | 'earth' | 'air' | 'water';
export type Modality = 'cardinal' | 'fixed' | 'mutable';
export type Sign = { slug: Record<Lang, string>; sym: string; element: Element; modality: Modality; tr: Text; en: Text };

export const ELEMENTS: Record<Element, Record<Lang, string>> = {
  fire: { tr: 'Ateş', en: 'Fire' }, earth: { tr: 'Toprak', en: 'Earth' },
  air: { tr: 'Hava', en: 'Air' }, water: { tr: 'Su', en: 'Water' },
};
export const MODALITIES: Record<Modality, Record<Lang, string>> = {
  cardinal: { tr: 'Öncü', en: 'Cardinal' }, fixed: { tr: 'Sabit', en: 'Fixed' }, mutable: { tr: 'Değişken', en: 'Mutable' },
};
export const LABELS: Record<Lang, { element: string; modality: string; ruler: string; jump: string }> = {
  tr: { element: 'Element', modality: 'Nitelik', ruler: 'Yönetici gezegen', jump: 'Burca git' },
  en: { element: 'Element', modality: 'Modality', ruler: 'Ruling planet', jump: 'Go to sign' },
};

export const SIGNS: Sign[] = [
  {
    slug: { tr: 'koc', en: 'aries' }, sym: '♈', element: 'fire', modality: 'cardinal',
    tr: {
      name: 'Koç', dates: '21 Mart – 19 Nisan', ruler: 'Mars',
      body: [
        'Koç, zodyak çarkını başlatan burçtur; ilk adımın, ilk kıvılcımın enerjisini taşır. Cesur, hızlı ve heveslidir; yarışmayı, öne çıkmayı ve meydan okumayı sever. Bir hedefe kilitlendiğinde kararlıdır. İçinde çocuksu ama lider bir ruh taşır ve hayatı deneyerek tanımak ister.',
        'Haritada Koç’un bulunduğu alan, güçlü bir potansiyelin ve yeni başlangıçların yeridir. Orada daha coşkulu, daha cesur davranırız; yeni projeler, yeni fikirler bu alanda filizlenir. Kısacası burası içimizdeki kahramanın sahnesidir.',
        'Dengesini kaybettiğinde sabırsızlık, öfke ve “önce ben” tavrı öne çıkabilir. Düşünmeden hareket edebilir, çabuk parlayıp çabuk sönebilir; başladığı işi bitirmeden yenisine koşabilir.',
        'Koç’un öğrenmesi gereken: sabretmek, dinlemek, başkalarının ihtiyaçlarını da görmek, dünyayı rakip değil yol arkadaşı olarak görmek ve her şeyin istediği anda değil, zamanı geldiğinde olacağını kabullenmek.',
      ],
    },
    en: {
      name: 'Aries', dates: '21 March – 19 April', ruler: 'Mars',
      body: [
        'Aries is the sign that sets the zodiac wheel in motion; it carries the energy of the first step, the first spark. Brave, quick and eager, it loves to compete, to lead the way and to take on a challenge. Once it locks onto a goal it is determined. It has a childlike yet commanding spirit and wants to get to know life by trying it.',
        'In the chart, the place where Aries falls is a place of strong potential and new beginnings. There we act with more enthusiasm and more courage; new projects and new ideas take root in this area. In short, this is the stage of the hero within us.',
        'When it loses its balance, impatience, anger and a “me first” attitude can come to the fore. It may act without thinking, flare up and burn out quickly, and rush to the next thing before finishing what it started.',
        'What Aries needs to learn: to be patient, to listen, to see other people’s needs too, to treat the world as a companion rather than a rival, and to accept that things happen when their time comes, not the moment it wants them.',
      ],
    },
  },
  {
    slug: { tr: 'boga', en: 'taurus' }, sym: '♉', element: 'earth', modality: 'fixed',
    tr: {
      name: 'Boğa', dates: '20 Nisan – 20 Mayıs', ruler: 'Venüs',
      body: [
        'Boğa, güven ve huzur arayan burçtur. Sakin, serinkanlı ve sadıktır; küçük şeylerden mutlu olmayı bilir. Güzelliğe, kaliteye ve konfora değer verir; doğayla, beş duyuyla ve hayatın keyifleriyle güçlü bir bağı vardır. Rekabetten hoşlanmaz, aidiyet duygusu kuvvetlidir.',
        'Haritada Boğa’nın bulunduğu alan, yeteneklerimizin ve kendimize verdiğimiz değerin yeridir. Bolluk, şükür ve maddi fırsatlar bu alanla ilgilidir; öz değerimizi buradaki yeteneklerle büyütebiliriz.',
        'Dengesini kaybettiğinde inatçılık, değişime direnç ve sahip olma takıntısı belirginleşir. Rahatını bozmak istemez, riskten kaçar, kıskançlığa ve aşırı biriktirmeye kayabilir.',
        'Boğa’nın öğrenmesi gereken: güveni eşyada değil kendi yeteneklerinde aramak, kaybetmekten korkmamak, değişime gönüllü olmak, esnemek ve gerektiğinde güvenli sulardan çıkıp risk almak.',
      ],
    },
    en: {
      name: 'Taurus', dates: '20 April – 20 May', ruler: 'Venus',
      body: [
        'Taurus is the sign that seeks security and peace. Calm, composed and loyal, it knows how to be happy with small things. It values beauty, quality and comfort, and has a strong bond with nature, the five senses and the pleasures of life. It does not enjoy competition, and its sense of belonging is strong.',
        'In the chart, the place where Taurus falls is the home of our talents and of the value we give ourselves. Abundance, gratitude and material opportunities belong to this area; we can grow our self-worth through the talents found here.',
        'When it loses its balance, stubbornness, resistance to change and an urge to possess become prominent. It does not want its comfort disturbed, avoids risk, and can slip into jealousy and hoarding.',
        'What Taurus needs to learn: to look for security in its own abilities rather than in possessions, not to fear loss, to welcome change, to bend, and to leave safe waters and take a risk when needed.',
      ],
    },
  },
  {
    slug: { tr: 'ikizler', en: 'gemini' }, sym: '♊', element: 'air', modality: 'mutable',
    tr: {
      name: 'İkizler', dates: '21 Mayıs – 20 Haziran', ruler: 'Merkür',
      body: [
        'İkizler, merakın ve iletişimin burcudur. Hızlı kavrar, çok yönlüdür; yeni insanlar tanımayı, haber almayı ve vermeyi, bilgiyi yaymayı sever. Zihni hareketlidir, ortamlara kolayca uyum sağlar ve gündelik hayatın her konusunda söyleyecek bir sözü vardır.',
        'Haritada İkizler’in bulunduğu alan, iletişime en açık, en meraklı olduğumuz yerdir. Sosyalleştiğimiz, öğrendiğimiz ve zıt seçenekler arasında köprü kurduğumuz alandır; burada konuşmak kadar dinlemeyi de öne çıkarmak gerekir.',
        'Dengesini kaybettiğinde dağınıklık, çabuk sıkılma ve tutarsızlık görülür. Yüzeyde kalabilir, sözü sivrileşebilir, bilgiyi abartabilir ya da çarpıtabilir.',
        'İkizler’in öğrenmesi gereken: zaman zaman yavaşlamak, dinlemek, öğrendiğini uygulamaya dökmek, ayrıntıları görmek, kararsızlığını kabul etmek ve açık, sürdürülebilir bir iletişim kurmak.',
      ],
    },
    en: {
      name: 'Gemini', dates: '21 May – 20 June', ruler: 'Mercury',
      body: [
        'Gemini is the sign of curiosity and communication. Quick to understand and versatile, it loves meeting new people, hearing and sharing news, and spreading information. Its mind is always moving, it adapts easily to any setting, and it has something to say about every part of daily life.',
        'In the chart, the place where Gemini falls is where we are most open to communication and most curious. It is the area where we socialise, learn and build bridges between opposite choices; here listening deserves as much attention as talking.',
        'When it loses its balance, scattered attention, quick boredom and inconsistency appear. It may stay on the surface, its words may turn sharp, and it may exaggerate or twist information.',
        'What Gemini needs to learn: to slow down now and then, to listen, to put what it learns into practice, to notice details, to accept its indecision and to communicate in a clear, lasting way.',
      ],
    },
  },
  {
    slug: { tr: 'yengec', en: 'cancer' }, sym: '♋', element: 'water', modality: 'cardinal',
    tr: {
      name: 'Yengeç', dates: '21 Haziran – 22 Temmuz', ruler: 'Ay',
      body: [
        'Yengeç, duygusal güven ihtiyacının burcudur. Sezgileri güçlü, hassas ve şefkatlidir; korumak, beslemek ve büyütmek onun doğasında vardır. Aile, yuva, geçmiş ve alışkanlıklar onun için önemlidir; güçlü bir hafızası vardır ve anılarını özenle saklar.',
        'Haritada Yengeç’in bulunduğu alan, köklerimizi ve aile enerjimizi anlamanın yoludur. En korumasız, en şefkatli olduğumuz; kendimizi nasıl besleyeceğimizi ve kime aile gibi bağlandığımızı gösteren alandır.',
        'Dengesini kaybettiğinde alınganlık, kaygı ve kapanma görülür. Sahiplendiklerine karşı kıskanç ve huysuz olabilir; duygusal ihtiyacı karşılanmadığında sert tepkiler verebilir.',
        'Yengeç’in öğrenmesi gereken: önce kendi duygularını beslemek, içsel güvenliğini kendi kurmak, geçmişi bırakabilmek, duygularını rahatça ifade etmek ve kendi ayakları üzerinde durmak.',
      ],
    },
    en: {
      name: 'Cancer', dates: '21 June – 22 July', ruler: 'Moon',
      body: [
        'Cancer is the sign of the need for emotional security. Intuitive, sensitive and caring, it is in its nature to protect, nourish and nurture. Family, home, the past and familiar habits matter to it; it has a strong memory and keeps its memories with care.',
        'In the chart, the place where Cancer falls is the way to understand our roots and our family energy. It is the area where we are most vulnerable and most tender, showing how we nourish ourselves and whom we bond with like family.',
        'When it loses its balance, touchiness, worry and withdrawal appear. It may be jealous and moody towards those it holds close, and react sharply when its emotional needs are not met.',
        'What Cancer needs to learn: to nourish its own feelings first, to build its inner security itself, to let go of the past, to express its feelings freely and to stand on its own two feet.',
      ],
    },
  },
  {
    slug: { tr: 'aslan', en: 'leo' }, sym: '♌', element: 'fire', modality: 'fixed',
    tr: {
      name: 'Aslan', dates: '23 Temmuz – 22 Ağustos', ruler: 'Güneş',
      body: [
        'Aslan, parlamak ve kendini ifade etmek isteyen burçtur. Cömert, dürüst, kararlı ve onurludur; yaratıcılığını ortaya koymayı ve takdir görmeyi sever. Kendine güvenir, pes etmez ve bulunduğu ortamda doğal bir lider gibi öne çıkar.',
        'Haritada Aslan’ın bulunduğu alan, kendimizi ortaya koymak, parlamak ve fark edilmek istediğimiz yerdir. Yaratıcılığımızı, özel hissettiğimiz yanımızı ve egomuzu sağlıklı biçimde sunabileceğimiz alanı gösterir.',
        'Dengesini kaybettiğinde kibir, gösteriş ve alkış ihtiyacı büyür. Eleştiriye kapanabilir, buyurgan ve “dediğim dedik” bir tavra girebilir.',
        'Aslan’ın öğrenmesi gereken: kendini başkalarının onayına bağlamadan kabul etmek, alçak gönüllü olmak, herkesin bir sahnesi olduğunu bilmek, başkalarını da takdir etmek ve yaratıcılığını herkesin yararına kullanmak.',
      ],
    },
    en: {
      name: 'Leo', dates: '23 July – 22 August', ruler: 'Sun',
      body: [
        'Leo is the sign that wants to shine and express itself. Generous, honest, determined and dignified, it loves to show its creativity and to be appreciated. It trusts itself, does not give up, and stands out like a natural leader wherever it is.',
        'In the chart, the place where Leo falls is where we want to show ourselves, to shine and to be noticed. It shows the area where we can present our creativity, the side of us that feels special, and our ego in a healthy way.',
        'When it loses its balance, arrogance, showing off and the need for applause grow. It may shut out criticism and become bossy, insisting on having the last word.',
        'What Leo needs to learn: to accept itself without depending on others’ approval, to be humble, to know that everyone has a stage of their own, to appreciate others too, and to use its creativity for everyone’s benefit.',
      ],
    },
  },
  {
    slug: { tr: 'basak', en: 'virgo' }, sym: '♍', element: 'earth', modality: 'mutable',
    tr: {
      name: 'Başak', dates: '23 Ağustos – 22 Eylül', ruler: 'Merkür',
      body: [
        'Başak, hasat zamanının burcudur: ayıklar, düzenler, emek verir. Titiz, çalışkan, analitik ve pratiktir; işini en iyi şekilde yapmak ister. Görev bilinci yüksektir ama ön planda olmayı pek istemez. Hizmet etmek, işe yaramak onun için değerlidir.',
        'Haritada Başak’ın bulunduğu alan, hüner geliştirdiğimiz, planlayıp düzenlediğimiz ve hizmet ettiğimiz yerdir. Bu alanda küçük ayrıntılar önemlidir; kendi işimizi kendimiz yapmamız gereken yeri gösterir.',
        'Dengesini kaybettiğinde aşırı eleştirellik, mükemmeliyetçilik ve kaygı öne çıkar. Zor beğenir, her şeye kanıt ister, kendine ve başkalarına karşı fazla sert olabilir.',
        'Başak’ın öğrenmesi gereken: ayrıntılara takılmadan bütünü görmek, kontrolü biraz bırakmak, hataya izin vermek, kendine güvenmek ve her şeyin doğru zamanda olacağına inanmak.',
      ],
    },
    en: {
      name: 'Virgo', dates: '23 August – 22 September', ruler: 'Mercury',
      body: [
        'Virgo is the sign of harvest time: it sorts, organises and puts in the work. Meticulous, hardworking, analytical and practical, it wants to do its job as well as it can. Its sense of duty is strong, yet it rarely wants to be in the spotlight. Being of service and being useful are what it values.',
        'In the chart, the place where Virgo falls is where we develop skills, plan, organise and serve. Small details matter in this area; it shows where we need to do our own work ourselves.',
        'When it loses its balance, harsh criticism, perfectionism and worry come to the fore. It is hard to please, asks for proof of everything, and can be too strict with itself and others.',
        'What Virgo needs to learn: to see the whole without getting stuck on details, to loosen its grip on control, to allow mistakes, to trust itself, and to believe that everything will happen at the right time.',
      ],
    },
  },
  {
    slug: { tr: 'terazi', en: 'libra' }, sym: '♎', element: 'air', modality: 'cardinal',
    tr: {
      name: 'Terazi', dates: '23 Eylül – 22 Ekim', ruler: 'Venüs',
      body: [
        'Terazi, denge, uyum ve adalet arayan burçtur. Nazik, diplomatik ve zariftir; sorunları kavgayla değil diyalogla, zekâsıyla çözer. Estetik ve sanatsal bir duyarlılığı vardır. İlişkiler onun için önemlidir; kendini de çoğu zaman ilişkiler aracılığıyla tanır.',
        'Haritada Terazi’nin bulunduğu alan, kendimizi başkalarının gözünden tanıdığımız yerdir. Ortaklık, birliktelik ve hakkaniyetli dengeler bu alanda kurulur; iç dengemizi de burada öğreniriz.',
        'Dengesini kaybettiğinde herkesi memnun etmeye çalışırken kendini unutabilir. Kararsızlaşabilir, gerçek duygularını güler yüzün arkasına saklayabilir, iyi niyeti kötüye kullanılabilir.',
        'Terazi’nin öğrenmesi gereken: hayır diyebilmek, her konuda onay beklememek, kendi ihtiyaçlarını fark etmek, gerektiğinde inisiyatif alıp hakkını savunmak ve kararlarını ertelememek.',
      ],
    },
    en: {
      name: 'Libra', dates: '23 September – 22 October', ruler: 'Venus',
      body: [
        'Libra is the sign that seeks balance, harmony and fairness. Kind, diplomatic and graceful, it solves problems through dialogue and wit rather than conflict. It has an aesthetic, artistic sensitivity. Relationships matter to it, and it often comes to know itself through them.',
        'In the chart, the place where Libra falls is where we come to know ourselves through other people’s eyes. Partnership, togetherness and fair balance are built in this area, and here we also learn our inner balance.',
        'When it loses its balance, it may forget itself while trying to please everyone. It can become indecisive, hide its true feelings behind a smile, and see its goodwill taken advantage of.',
        'What Libra needs to learn: to say no, to stop waiting for approval on everything, to notice its own needs, to take the initiative and stand up for itself when needed, and not to put off its decisions.',
      ],
    },
  },
  {
    slug: { tr: 'akrep', en: 'scorpio' }, sym: '♏', element: 'water', modality: 'fixed',
    tr: {
      name: 'Akrep', dates: '23 Ekim – 21 Kasım', ruler: 'Mars / Plüton',
      body: [
        'Akrep, derinliğin ve dönüşümün burcudur. Tutkulu, sezgisel ve gizemlidir; insan psikolojisini iyi okur, sır saklamayı bilir. Krizlerde soğukkanlı ve stratejiktir; karanlık yanlarıyla yüzleşme cesaretine sahiptir ve her zorluktan yenilenerek çıkabilir.',
        'Haritada Akrep’in bulunduğu alan, dönüşümün kaçınılmaz olduğu yerdir. Gelişimimizi engelleyen şeyleri bırakmamız, tutunduklarımızı salıvermemiz gereken alanı gösterir; bıraktıkça yenisine yer açılır.',
        'Dengesini kaybettiğinde kuşku, kıskançlık ve kontrol ihtiyacı büyür. Kin tutabilir, duygularını bastırabilir, sözüyle iğneleyebilir ve uç noktalara gidebilir.',
        'Akrep’in öğrenmesi gereken: teslim olmak ve bırakmak, bağışlamak, sahip olduklarına şükretmek, hayatın küçük keyiflerinden beslenmek ve gücün başkalarından değil kendi içinden geldiğini kabul etmek.',
      ],
    },
    en: {
      name: 'Scorpio', dates: '23 October – 21 November', ruler: 'Mars / Pluto',
      body: [
        'Scorpio is the sign of depth and transformation. Passionate, intuitive and mysterious, it reads human psychology well and knows how to keep a secret. In a crisis it is cool-headed and strategic; it has the courage to face its darker sides and can come out of every hardship renewed.',
        'In the chart, the place where Scorpio falls is where transformation cannot be avoided. It shows the area where we need to drop what holds back our growth and release what we cling to; each time we let go, room opens for something new.',
        'When it loses its balance, suspicion, jealousy and the need for control grow. It may hold grudges, suppress its feelings, sting with its words and go to extremes.',
        'What Scorpio needs to learn: to surrender and let go, to forgive, to be grateful for what it has, to draw strength from life’s small pleasures, and to accept that power comes from within rather than from others.',
      ],
    },
  },
  {
    slug: { tr: 'yay', en: 'sagittarius' }, sym: '♐', element: 'fire', modality: 'mutable',
    tr: {
      name: 'Yay', dates: '22 Kasım – 21 Aralık', ruler: 'Jüpiter',
      body: [
        'Yay, keşfin ve anlam arayışının burcudur. İyimser, coşkulu ve özgürlüğüne düşkündür; seyahat etmeyi, öğrenmeyi, felsefeyi ve büyük resmi görmeyi sever. Samimidir, her organizasyonda “ben de varım” der ve güçlü bir etik anlayışı vardır.',
        'Haritada Yay’ın bulunduğu alan, büyümek ve genişlemek istediğimiz yerdir. Vizyonumuzu geliştirdiğimiz, yaşam amacımızı aradığımız ve fırsatların kapısını araladığımız alanı gösterir.',
        'Dengesini kaybettiğinde abartı, büyük vaatler ve patavatsızlık görülür. Çabuk inanabilir, yargılayıcı ya da fanatik olabilir; gündelik sorumluluklardan kaçabilir.',
        'Yay’ın öğrenmesi gereken: bilgiyi doğru kullanmak, yeni fikirlere açık kalmak, kibre kapılmamak, hedef belirlemek, zaman zaman yavaşlamak ve herkesin kendi doğrusu olabileceğini kabul etmek.',
      ],
    },
    en: {
      name: 'Sagittarius', dates: '22 November – 21 December', ruler: 'Jupiter',
      body: [
        'Sagittarius is the sign of exploration and the search for meaning. Optimistic, enthusiastic and fond of its freedom, it loves to travel, to learn, to explore philosophy and to see the big picture. It is warm and open, always ready to join in, and has a strong sense of ethics.',
        'In the chart, the place where Sagittarius falls is where we want to grow and expand. It shows the area where we develop our vision, search for our purpose in life and open the door to opportunities.',
        'When it loses its balance, exaggeration, big promises and tactlessness appear. It may believe too quickly, become judgemental or fanatical, and avoid everyday responsibilities.',
        'What Sagittarius needs to learn: to use knowledge wisely, to stay open to new ideas, not to give in to arrogance, to set goals, to slow down now and then, and to accept that everyone may have a truth of their own.',
      ],
    },
  },
  {
    slug: { tr: 'oglak', en: 'capricorn' }, sym: '♑', element: 'earth', modality: 'cardinal',
    tr: {
      name: 'Oğlak', dates: '22 Aralık – 19 Ocak', ruler: 'Satürn',
      body: [
        'Oğlak, sabırla zirveye tırmanan burçtur. Disiplinli, sorumluluk sahibi ve kararlıdır; uzun vadeli planlar yapar, sağlam yapılar kurar. Saygınlık ve başarı onun için önemlidir; dik durmak ve güçlü görünmek en temel motivasyonudur.',
        'Haritada Oğlak’ın bulunduğu alan, hedef ve sorumluluk bilinciyle hareket etmemiz gereken yerdir. Hayatımızda iz bırakacak başarıların potansiyeli buradadır; emin adımlarla ilerledikçe zirveye ulaşırız.',
        'Dengesini kaybettiğinde katılık, soğukluk ve aşırı kontrol görülür. Duygularını bastırabilir, karamsarlaşabilir, işten başka bir şeye yer bırakmayabilir.',
        'Oğlak’ın öğrenmesi gereken: duygularına ve şefkate alan açmak, kendi koyduğu kuralları esnetmek, her şeyin sorumluluğunu tek başına taşımamak, kendini takdir etmek ve hatalarını tecrübe olarak görmek.',
      ],
    },
    en: {
      name: 'Capricorn', dates: '22 December – 19 January', ruler: 'Saturn',
      body: [
        'Capricorn is the sign that patiently climbs to the summit. Disciplined, responsible and determined, it makes long-term plans and builds solid structures. Respect and achievement matter to it; standing tall and looking strong is its most basic motivation.',
        'In the chart, the place where Capricorn falls is where we need to act with a sense of purpose and responsibility. The potential for achievements that leave a mark on our life lies here; step by steady step, we reach the summit.',
        'When it loses its balance, rigidity, coldness and excessive control appear. It may suppress its feelings, grow pessimistic and leave room for nothing but work.',
        'What Capricorn needs to learn: to make room for its feelings and for tenderness, to relax the rules it sets for itself, not to carry every responsibility alone, to appreciate itself and to see its mistakes as experience.',
      ],
    },
  },
  {
    slug: { tr: 'kova', en: 'aquarius' }, sym: '♒', element: 'air', modality: 'fixed',
    tr: {
      name: 'Kova', dates: '20 Ocak – 18 Şubat', ruler: 'Satürn / Uranüs',
      body: [
        'Kova, yeniliğin ve özgürlüğün burcudur. İleri görüşlü, özgün ve vizyon sahibidir; geleceğin eğilimlerini önceden sezer. Grup bilinci, eşitlik ve dostluk onun için önemlidir. Dışa dönüktür ama mesafesini korur; önyargısız ve tarafsız bakmayı bilir.',
        'Haritada Kova’nın bulunduğu alan, geleceğe dönük olduğumuz, özgünlüğümüzü yarattığımız yerdir. Kalıpları kırdığımız, kendimizi güncellediğimiz ve dostluk çevremizle büyüdüğümüz alanı gösterir.',
        'Dengesini kaybettiğinde ukalalık, isyankârlık ve duygusal soğukluk görülür. Sabit fikirli, öngörülemez ya da topluluktan kopuk olabilir.',
        'Kova’nın öğrenmesi gereken: gözlemci kalmak yerine hayata katılmak, bilgiyi deneyime dönüştürmek, bağlanmaktan korkmadan ilişki kurmak ve başkalarının değil kendi hayallerinin peşinden gitmek.',
      ],
    },
    en: {
      name: 'Aquarius', dates: '20 January – 18 February', ruler: 'Saturn / Uranus',
      body: [
        'Aquarius is the sign of innovation and freedom. Forward-looking, original and visionary, it senses the trends of the future before they arrive. Group spirit, equality and friendship matter to it. It is outgoing yet keeps its distance, and knows how to look at things without prejudice or bias.',
        'In the chart, the place where Aquarius falls is where we look to the future and create our own originality. It shows the area where we break patterns, update ourselves and grow together with our circle of friends.',
        'When it loses its balance, a know-it-all attitude, rebelliousness and emotional coldness appear. It may become stubborn, unpredictable or cut off from the community.',
        'What Aquarius needs to learn: to take part in life instead of only watching, to turn knowledge into experience, to form relationships without fear of commitment, and to follow its own dreams rather than other people’s.',
      ],
    },
  },
  {
    slug: { tr: 'balik', en: 'pisces' }, sym: '♓', element: 'water', modality: 'mutable',
    tr: {
      name: 'Balık', dates: '19 Şubat – 20 Mart', ruler: 'Jüpiter / Neptün',
      body: [
        'Balık, zodyağın son burcudur; sınırların çözüldüğü, her şeyin birbirine karıştığı yerdir. Empatik, fedakâr ve sezgiseldir; çevresindekilerin yaşadıklarını derinden hisseder. Hayal gücü uçsuz bucaksızdır, sanata ve maneviyata yatkındır, yardım etmek onun doğasındadır.',
        'Haritada Balık’ın bulunduğu alan, inanç, ilham ve teslimiyetin yeridir. Sevgiye ve ilhama açıldığımız, zaman zaman içe dönüp kendimizi dinlememiz gereken alanı gösterir.',
        'Dengesini kaybettiğinde yönünü kaybedebilir, gerçeklerden kaçabilir, kolay etkilenebilir. Kurban rolüne düşebilir, düzen kurmakta ve sözünü tutmakta zorlanabilir.',
        'Balık’ın öğrenmesi gereken: hedef belirlemek, duygularını akılla dengelemek, ilhamlarını somut bir şeye dönüştürmek, rutin ve düzen kurmak ve vazgeçmek yerine harekete geçmek.',
      ],
    },
    en: {
      name: 'Pisces', dates: '19 February – 20 March', ruler: 'Jupiter / Neptune',
      body: [
        'Pisces is the last sign of the zodiac, where boundaries dissolve and everything flows into everything else. Empathetic, selfless and intuitive, it feels deeply what the people around it are going through. Its imagination is boundless, it is drawn to art and spirituality, and helping others is in its nature.',
        'In the chart, the place where Pisces falls is the home of faith, inspiration and surrender. It shows the area where we open ourselves to love and inspiration, and where we need to turn inward now and then and listen to ourselves.',
        'When it loses its balance, it may lose its direction, escape from reality and be easily swayed. It can fall into the role of the victim and struggle to create order and keep its word.',
        'What Pisces needs to learn: to set goals, to balance its feelings with reason, to turn its inspiration into something concrete, to build routine and order, and to take action instead of giving up.',
      ],
    },
  },
];

export const signPath = (s: Sign, lang: Lang) => (lang === 'tr' ? '/burclar/' : '/en/signs/') + s.slug[lang];
export const findSign = (slug: string, lang: Lang) => SIGNS.find((s) => s.slug[lang] === slug);

// Sekme başlığı ve sayfa başlığı: "Koç Burcu" / "Aries"
export const signTitle = (i: number, lang: Lang) => (lang === 'tr' ? `${SIGNS[i].tr.name} Burcu` : SIGNS[i].en.name);
