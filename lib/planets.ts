import type { Lang } from './routes';

// Gezegenler sayfasının içeriği. Kaynak: ders notları "GEZEGENLER VE ANAHTAR KELİMELERİ" + "GEZEGENLER"
// (cümleler yeniden yazıldı; sağlık, retro ayrıntıları ve dini/ezoterik kısımlar alınmadı).
// Bilgi kutuları: yönettiği burç · yüceldiği burç.
// 4 paragraf: özü · haritada bulunduğu alan · güçlü olduğunda · zorlandığında.

type Text = { name: string; rules: string; exalt: string; body: [string, string, string, string] };
export type Group = 'light' | 'personal' | 'social' | 'generation';
export type Planet = { slug: Record<Lang, string>; sym: string; group: Group; tr: Text; en: Text };

export const GROUPS: Record<Group, Record<Lang, string>> = {
  light: { tr: 'Kişisel gezegen (ışık)', en: 'Personal planet (luminary)' },
  personal: { tr: 'Kişisel gezegen', en: 'Personal planet' },
  social: { tr: 'Toplumsal gezegen', en: 'Social planet' },
  generation: { tr: 'Kuşak gezegeni', en: 'Generational planet' },
};
export const P_LABELS: Record<Lang, { rules: string; exalt: string; jump: string }> = {
  tr: { rules: 'Yönettiği burç', exalt: 'Yüceldiği burç', jump: 'Gezegene git' },
  en: { rules: 'Rules', exalt: 'Exalted in', jump: 'Go to planet' },
};

export const PLANETS: Planet[] = [
  {
    slug: { tr: 'gunes', en: 'sun' }, sym: '☉', group: 'light',
    tr: {
      name: 'Güneş', rules: 'Aslan', exalt: 'Koç',
      body: [
        'Güneş haritanın merkezidir; kimliğimizi, irademizi ve yaşam enerjimizi anlatır. Kim olduğumuzu, neye karar verdiğimizi ve hayatta neyin peşinden gittiğimizi gösterir. Diğer gezegenler onun etrafında döner; hepsi bir biçimde Güneş’e, yani özümüze hizmet eder.',
        'Haritada Güneş’in bulunduğu alan, parlamak, görünür olmak ve kendimizi ifade etmek istediğimiz yerdir. Amaçlarımızı, hedeflerimizi ve gerçek kimliğimize ulaşma isteğimizi bu alanda yaşarız.',
        'Güçlü olduğunda özgüven, cömertlik, cesaret ve sıcaklık verir; kişi hayata güvenir, kararlarını net verir ve çevresine ilham olur.',
        'Zorlandığında enerji düşebilir, kişi başkalarının gölgesinde kalabilir ya da tam tersine kibir, büyüklenme ve buyurganlık öne çıkabilir.',
      ],
    },
    en: {
      name: 'Sun', rules: 'Leo', exalt: 'Aries',
      body: [
        'The Sun is the centre of the chart; it describes our identity, our will and our life energy. It shows who we are, what we decide and what we pursue in life. The other planets revolve around it, and in one way or another they all serve the Sun, that is, our core self.',
        'In the chart, the place where the Sun falls is where we want to shine, to be seen and to express ourselves. We live out our aims, our goals and our wish to reach our true identity in this area.',
        'When it is strong, it brings self-confidence, generosity, courage and warmth; the person trusts life, makes clear decisions and inspires those around them.',
        'When it is challenged, energy may drop and the person may live in others’ shadow, or, on the contrary, arrogance, grandiosity and bossiness may come to the fore.',
      ],
    },
  },
  {
    slug: { tr: 'ay', en: 'moon' }, sym: '☽', group: 'light',
    tr: {
      name: 'Ay', rules: 'Yengeç', exalt: 'Boğa',
      body: [
        'Ay duygularımızı, ihtiyaçlarımızı ve bilinçaltımızı anlatır. Kendimizi nerede güvende hissettiğimizi, nasıl beslendiğimizi ve neye otomatik tepki verdiğimizi gösterir. Anneyle kurduğumuz ilk bağı, aidiyet duygumuzu ve anılarımızı taşır. Güneş’in ışığını yansıttığı gibi, gökteki etkileri de gündelik hayatımıza yansıtır.',
        'Haritada Ay’ın bulunduğu alan, en hassas olduğumuz, kendiliğinden çekildiğimiz ve tanıdık bulduğumuz yerdir. Burada hem korunmak hem beslenmek isteriz; ruh halimizin gelgitleri de en çok bu alanda hissedilir.',
        'Güçlü olduğunda şefkat, sezgi, sıcak bağlar ve huzur verir; kişi duygularını rahatça yaşar ve çevresini besler.',
        'Zorlandığında kaygı, alınganlık, ani duygu değişimleri ve güvensizlik görülebilir; kişi duygusal bağ kurmakta ya da hayatın zorluklarıyla yüzleşmekte zorlanabilir.',
      ],
    },
    en: {
      name: 'Moon', rules: 'Cancer', exalt: 'Taurus',
      body: [
        'The Moon describes our feelings, our needs and our subconscious. It shows where we feel safe, how we nourish ourselves and what we react to automatically. It carries our first bond with our mother, our sense of belonging and our memories. Just as it reflects the Sun’s light, it reflects the influences of the sky into our daily lives.',
        'In the chart, the place where the Moon falls is where we are most sensitive, where we are drawn without thinking and what feels familiar. Here we want both to be protected and to be nourished, and the ebb and flow of our moods is felt most strongly in this area.',
        'When it is strong, it brings tenderness, intuition, warm bonds and peace; the person lives their feelings freely and nurtures those around them.',
        'When it is challenged, worry, touchiness, sudden mood swings and insecurity may appear; the person may struggle to form emotional bonds or to face life’s difficulties.',
      ],
    },
  },
  {
    slug: { tr: 'merkur', en: 'mercury' }, sym: '☿', group: 'personal',
    tr: {
      name: 'Merkür', rules: 'İkizler, Başak', exalt: 'Başak',
      body: [
        'Merkür zihnimizi ve iletişimimizi anlatır. Nasıl düşündüğümüzü, nasıl öğrendiğimizi, nasıl konuştuğumuzu ve bilgiyi nasıl yorumladığımızı gösterir. Meraklı, hızlı ve hareketlidir; günlük işler için pratik çözümler üreten, analiz eden tarafımızdır.',
        'Haritada Merkür’ün bulunduğu alan, zihnimizin en çok meşgul olduğu, bilgi alışverişi yaptığımız ve fikir ürettiğimiz yerdir.',
        'Güçlü olduğunda keskin bir zekâ, kolay uyum, hazırcevaplık ve etkili bir ifade gücü verir.',
        'Zorlandığında dağınık düşünce, kararsızlık, endişe, dedikodu ve sürekli fikir değiştirme görülebilir.',
      ],
    },
    en: {
      name: 'Mercury', rules: 'Gemini, Virgo', exalt: 'Virgo',
      body: [
        'Mercury describes our mind and our communication. It shows how we think, how we learn, how we speak and how we interpret information. Curious, quick and restless, it is the part of us that analyses and finds practical solutions for everyday tasks.',
        'In the chart, the place where Mercury falls is where our mind is busiest, where we exchange information and come up with ideas.',
        'When it is strong, it brings a sharp intellect, easy adaptability, quick wit and a powerful way with words.',
        'When it is challenged, scattered thinking, indecision, worry, gossip and constantly changing opinions may appear.',
      ],
    },
  },
  {
    slug: { tr: 'venus', en: 'venus' }, sym: '♀', group: 'personal',
    tr: {
      name: 'Venüs', rules: 'Boğa, Terazi', exalt: 'Balık',
      body: [
        'Venüs sevgiyi, uyumu ve güzelliği anlatır. Neyi sevdiğimizi, neye değer verdiğimizi, nelerden keyif aldığımızı ve sevgimizi nasıl gösterdiğimizi ortaya koyar. İlişkiler, estetik, sanat, öz değer ve maddi değerler onun alanındadır.',
        'Haritada Venüs’ün bulunduğu alan, keyif aldığımız, kendimizi mutlu hissettiğimiz ve yeteneklerimizi kolayca ortaya koyduğumuz yerdir. Hayatımıza neyi çektiğimizi de bu alan gösterir.',
        'Güçlü olduğunda zarafet, nezaket, uyum, sanatsal duyarlılık ve kendini sevme verir; kişi ilişkilerde dengeyi kolay kurar.',
        'Zorlandığında aşırı keyif düşkünlüğü, kıskançlık, sadakatsizlik, savurganlık ya da kendine değer vermekte güçlük görülebilir.',
      ],
    },
    en: {
      name: 'Venus', rules: 'Taurus, Libra', exalt: 'Pisces',
      body: [
        'Venus describes love, harmony and beauty. It reveals what we love, what we value, what we enjoy and how we show our affection. Relationships, aesthetics, art, self-worth and material values all belong to it.',
        'In the chart, the place where Venus falls is where we find pleasure, feel happy and show our talents with ease. This area also shows what we attract into our lives.',
        'When it is strong, it brings grace, kindness, harmony, artistic sensitivity and self-love; the person finds balance in relationships easily.',
        'When it is challenged, overindulgence, jealousy, unfaithfulness, extravagance or difficulty in valuing oneself may appear.',
      ],
    },
  },
  {
    slug: { tr: 'mars', en: 'mars' }, sym: '♂', group: 'personal',
    tr: {
      name: 'Mars', rules: 'Koç, Akrep', exalt: 'Oğlak',
      body: [
        'Mars enerjimizi, cesaretimizi ve harekete geçme gücümüzü anlatır. Bizi neyin harekete geçirdiğini, nasıl mücadele ettiğimizi, öfkemizi ve rekabet isteğimizi nasıl yaşadığımızı gösterir. İçimizdeki savaşçıdır; kendimizi savunma ve ayağa kalkma gücümüzdür.',
        'Haritada Mars’ın bulunduğu alan, çaba gösterdiğimiz, mücadele ettiğimiz ve odaklandığımız yerdir. Dokunduğu konuyu hızlandırır.',
        'Güçlü olduğunda girişkenlik, cesaret, dayanıklılık ve liderlik verir; kişi risk almaktan çekinmez ve zorlukları aşar.',
        'Zorlandığında öfke, sabırsızlık, kavgacılık ve her şeyi yarışa çevirme eğilimi görülebilir; enerji bazen de içe dönüp kişiyi yorabilir.',
      ],
    },
    en: {
      name: 'Mars', rules: 'Aries, Scorpio', exalt: 'Capricorn',
      body: [
        'Mars describes our energy, our courage and our drive to act. It shows what sets us in motion, how we fight, and how we live out our anger and our wish to compete. It is the warrior within us: our power to defend ourselves and to get back on our feet.',
        'In the chart, the place where Mars falls is where we make an effort, where we struggle and where we focus. It speeds up whatever it touches.',
        'When it is strong, it brings initiative, courage, endurance and leadership; the person does not shy away from risk and overcomes difficulties.',
        'When it is challenged, anger, impatience, combativeness and a tendency to turn everything into a race may appear; sometimes the energy turns inward and wears the person out.',
      ],
    },
  },
  {
    slug: { tr: 'jupiter', en: 'jupiter' }, sym: '♃', group: 'social',
    tr: {
      name: 'Jüpiter', rules: 'Yay, Balık', exalt: 'Yengeç',
      body: [
        'Jüpiter büyümeyi, genişlemeyi, şansı ve bolluğu anlatır. İnançlarımızı, ahlak ve adalet anlayışımızı, hayata yüklediğimiz anlamı gösterir. Astrolojinin “büyük iyicil”idir; bulunduğu yeri bir büyüteç gibi büyütür.',
        'Haritada Jüpiter’in bulunduğu alan, fırsatları yakaladığımız, desteklendiğimiz ve özgürce geliştiğimiz yerdir. Bilgeleştiğimiz ve korunduğumuzu hissettiğimiz alanı gösterir.',
        'Güçlü olduğunda iyimserlik, cömertlik, açık fikirlilik, adalet duygusu ve neşe verir.',
        'Zorlandığında abartı, aşırı güven, kibir, savurganlık ve yapabileceğinden fazlasını vaat etme görülebilir.',
      ],
    },
    en: {
      name: 'Jupiter', rules: 'Sagittarius, Pisces', exalt: 'Cancer',
      body: [
        'Jupiter describes growth, expansion, luck and abundance. It shows our beliefs, our sense of morality and justice, and the meaning we give to life. It is astrology’s “great benefic”; like a magnifying glass, it enlarges whatever area it occupies.',
        'In the chart, the place where Jupiter falls is where we seize opportunities, receive support and grow freely. It shows the area where we gain wisdom and feel protected.',
        'When it is strong, it brings optimism, generosity, open-mindedness, a sense of justice and joy.',
        'When it is challenged, exaggeration, overconfidence, arrogance, extravagance and promising more than one can deliver may appear.',
      ],
    },
  },
  {
    slug: { tr: 'saturn', en: 'saturn' }, sym: '♄', group: 'social',
    tr: {
      name: 'Satürn', rules: 'Oğlak, Kova', exalt: 'Terazi',
      body: [
        'Satürn sınırları, sorumluluğu, disiplini ve zamanı anlatır. Kurallar, yapılar, gecikmeler ve sabır gerektiren her şey onun alanındadır. Zorladığı için sevilmez; ama bize sağlam temel kurmayı, deneyimden öğrenmeyi ve olgunlaşmayı o öğretir. Hayatın köşeleri gibidir; çarptıkça şekil alırız.',
        'Haritada Satürn’ün bulunduğu alan, korkularımızla yüzleştiğimiz, zorlandığımız ve zamanla ustalaştığımız yerdir. Başta zor gelen bu konu, emek verdikçe en iyi yaptığımız şeylerden birine dönüşebilir.',
        'Güçlü olduğunda disiplin, sabır, sorumluluk, derinlik ve kalıcı başarılar verir.',
        'Zorlandığında gecikmeler, kısıtlanmışlık, karamsarlık, yalnızlık ve aşırı kontrol görülebilir.',
      ],
    },
    en: {
      name: 'Saturn', rules: 'Capricorn, Aquarius', exalt: 'Libra',
      body: [
        'Saturn describes limits, responsibility, discipline and time. Rules, structures, delays and everything that requires patience belong to it. It is not well liked because it puts us to the test, yet it is Saturn that teaches us to build solid foundations, to learn from experience and to mature. It is like the corners of life: each time we bump into them, we take shape.',
        'In the chart, the place where Saturn falls is where we face our fears, where we struggle and where, over time, we gain mastery. A subject that feels hard at first can become one of the things we do best as we put in the work.',
        'When it is strong, it brings discipline, patience, responsibility, depth and lasting achievements.',
        'When it is challenged, delays, a feeling of restriction, pessimism, loneliness and excessive control may appear.',
      ],
    },
  },
  {
    slug: { tr: 'uranus', en: 'uranus' }, sym: '♅', group: 'generation',
    tr: {
      name: 'Uranüs', rules: 'Kova (modern)', exalt: 'Akrep',
      body: [
        'Uranüs ani değişimi, özgürlüğü, yeniliği ve özgünlüğü anlatır. Kalıpları kırar, sınırları aşar, alışılmışın dışına çıkar. Satürn düzeni kurarken Uranüs onu sarsar; geleceğe bakar. Astrolojide “büyük uyandırıcı” olarak bilinir.',
        'Yavaş hareket ettiği için aynı yıllarda doğan herkeste aynı burçtadır; bu yüzden haritada en çok bulunduğu alana bakılır. O alan, beklenmedik değişimlerin yaşandığı ve bağımsızlık istediğimiz yerdir.',
        'Güçlü olduğunda yaratıcılık, sezgi, sıra dışı bir stil ve yenilikçi fikirler verir.',
        'Zorlandığında huzursuzluk, ani kopuşlar, aşırılık ve kaotik bir değişkenlik görülebilir.',
      ],
    },
    en: {
      name: 'Uranus', rules: 'Aquarius (modern)', exalt: 'Scorpio',
      body: [
        'Uranus describes sudden change, freedom, innovation and originality. It breaks patterns, crosses boundaries and steps outside the ordinary. Where Saturn builds order, Uranus shakes it up and looks to the future. In astrology it is known as “the great awakener”.',
        'Because it moves slowly, it is in the same sign for everyone born in the same years, so in a chart the area it occupies matters most. That area is where unexpected changes happen and where we long for independence.',
        'When it is strong, it brings creativity, intuition, an unconventional style and innovative ideas.',
        'When it is challenged, restlessness, sudden breaks, excess and a chaotic changeability may appear.',
      ],
    },
  },
  {
    slug: { tr: 'neptun', en: 'neptune' }, sym: '♆', group: 'generation',
    tr: {
      name: 'Neptün', rules: 'Balık (modern)', exalt: 'Yengeç',
      body: [
        'Neptün hayal gücünü, sezgiyi, ilhamı ve sınırların çözülmesini anlatır. Sanat, müzik, sinema, maneviyat ve empati onun alanındadır. Bütünle bir olma isteğini taşır; ama aynı sis, gerçeği görmeyi de zorlaştırabilir.',
        'Haritada Neptün’ün bulunduğu alan, ilham aldığımız ve kendimizi bir şeye adadığımız yerdir. Aynı zamanda yanılgılara ve hayal kırıklıklarına en açık olduğumuz alandır.',
        'Güçlü olduğunda yaratıcılık, şefkat, derin sezgi ve şifa veren bir enerji verir.',
        'Zorlandığında kafa karışıklığı, gerçeklerden kaçma, kolay etkilenme ve hayalperestlik görülebilir.',
      ],
    },
    en: {
      name: 'Neptune', rules: 'Pisces (modern)', exalt: 'Cancer',
      body: [
        'Neptune describes imagination, intuition, inspiration and the dissolving of boundaries. Art, music, film, spirituality and empathy belong to it. It carries the wish to become one with the whole, yet the same mist can make it hard to see reality.',
        'In the chart, the place where Neptune falls is where we find inspiration and devote ourselves to something. It is also the area where we are most open to illusions and disappointments.',
        'When it is strong, it brings creativity, compassion, deep intuition and a healing energy.',
        'When it is challenged, confusion, escaping from reality, being easily swayed and daydreaming may appear.',
      ],
    },
  },
  {
    slug: { tr: 'pluton', en: 'pluto' }, sym: '♇', group: 'generation',
    tr: {
      name: 'Plüton', rules: 'Akrep (modern)', exalt: 'Aslan',
      body: [
        'Plüton derin dönüşümü, gücü, yıkımı ve yeniden doğuşu anlatır. Eskiyi tamamen ortadan kaldırıp yeniye yer açar; dokunduğu şey bir daha eskisi gibi olmaz. En derin korkularımızla yüzleştirir; çünkü en büyük gücümüz de oradadır.',
        'Haritada Plüton’un bulunduğu alan, hayatımızda dönüm noktaları yaşadığımız ve köklü değişimlerden geçtiğimiz yerdir.',
        'Güçlü olduğunda karizma, dayanıklılık, kriz yönetme becerisi ve küllerinden yeniden doğma gücü verir.',
        'Zorlandığında güç mücadelesi, kontrol takıntısı, kıskançlık ve yıkıcı bir hırs görülebilir.',
      ],
    },
    en: {
      name: 'Pluto', rules: 'Scorpio (modern)', exalt: 'Leo',
      body: [
        'Pluto describes deep transformation, power, destruction and rebirth. It clears away the old completely to make room for the new; nothing it touches is ever the same again. It makes us face our deepest fears, because that is also where our greatest strength lies.',
        'In the chart, the place where Pluto falls is where we go through turning points and profound changes in our lives.',
        'When it is strong, it brings charisma, resilience, skill in handling crises and the power to rise from the ashes.',
        'When it is challenged, power struggles, an obsession with control, jealousy and a destructive ambition may appear.',
      ],
    },
  },
];

export const planetPath = (p: Planet, lang: Lang) => (lang === 'tr' ? '/gezegenler/' : '/en/planets/') + p.slug[lang];
export const findPlanet = (slug: string, lang: Lang) => PLANETS.find((p) => p.slug[lang] === slug);
