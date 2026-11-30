// Site metinleri (TR/EN). Gezegen metinleri astroloji ders dokümanlarına dayanarak yazıldı (gezegenler.pptx, GEZEGENLER VE ANAHTAR KELİMELERİ.pdf)
export const SIGNS = {
  tr: ['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'],
  en: ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']
};

export const I18N = {
  tr: {
    langGroup: 'Dil', menuOpen: 'Menüyü aç', menuClose: 'Menüyü kapat', brand: 'Zodyak', navLabel: 'Ana menü',
    navConsult: 'Danışmanlıklar', navChart: 'Doğum Haritası Çıkar', navSigns: 'Burçlar', navPlanets: 'Gezegenler', navNode: 'Kuzey Ay Düğümü', navVoc: 'Ay Boşlukta Takvimi', navBeauty: 'Güzellik Takvimi', navBlog: 'Blog Yazıları',
    navContact: 'İletişim', navFoot: 'Taslak · menü bağlantıları boş',
    sagiLabel: 'Sagi ile sohbet', sagiSub: 'Yapay zekâ astroloji asistanı', sagiClose: 'Sohbeti kapat', sagiPh: 'Sagi’ye bir soru sor', sagiSend: 'Gönder', sagiOpen: 'Yapay zekâ asistanı Sagi ile sohbeti aç',
    sagiTag: 'Yapay zekâ asistanına sor', sagiNote: 'Sagi bir yapay zekâdır, hata yapabilir.',
    sagiHello: 'Merhaba, ben Sagi ♐︎ SKYCODE’un yapay zekâ asistanıyım. Burçlar ve gezegenler hakkında sorularını yanıtlayabilirim.',
    sagiTyping: 'Sagi yazıyor…', sagiErrBusy: 'Biraz hızlı gittik, bir dakika sonra tekrar yazar mısın?',
    sagiErrDown: 'Şu an yanıt veremiyorum, lütfen biraz sonra tekrar dene.',
    sagiConsentInfo: 'Sagi’ye yazdıkların, yanıt hazırlanması için Google Gemini’ye (yurt dışı) iletilir; sohbet 1 saat saklanır. Lütfen ad, doğum tarihi, sağlık gibi kişisel bilgilerini yazma.',
    sagiConsentA: '', sagiConsentLink: 'KVKK Aydınlatma Metni', sagiConsentB: '’ni okudum; mesajlarımın bu amaçla işlenmesine ve yurt dışına aktarılmasına açık rıza veriyorum.',
    sagiConsentBtn: 'Onaylıyorum',
    heroLabel: 'Açılış gösterisi', stageLabel: 'Gösteri: fare üstündeyken tekerleği yukarı çevirince ilerler', pnavLabel: 'Gezegenler',
    hint: 'Tekerleği yukarı çevir ya da ▶ simgesine bas', resume: 'Devam et', play: 'Oynat', pause: 'Duraklat',
    badge: 'Taslak · yer tutucu göz videosu', loading: 'Gökyüzü yükleniyor', loadErr: 'Görseller yüklenemedi',
    dotEye: 'Göz', dotMilky: 'Samanyolu', dotZodiac: 'Zodyak',
    rules1: 'Yönettiği burç', rulesN: 'Yönettiği burçlar', join: ', ',
    chartCtaTitle: 'Doğum Haritanı Ücretsiz Çıkar', chartCtaText: 'Doğduğun anın gökyüzünü gör: gezegenlerin, yükselenin, evlerin ve element dengen.', chartCtaBtn: 'Haritamı Çıkar',
    consTitle: 'Danışmanlıklar', consGo: 'İncele →',
    k1t: 'Doğum Haritası', k1d: 'Doğduğun andaki gökyüzü: karakterin, yeteneklerin ve bu hayattaki yolun.',
    k2t: 'Güneş Dönüş Haritası', k2d: 'Bir doğum gününden diğerine, önündeki yılın ana temaları.',
    k3t: 'Sinastri Haritası', k3d: 'İki haritayı üst üste koyar; ilişkinin uyumunu ve sınavlarını gösterir.',
    k4t: 'Horary · Soru Astrolojisi', k4d: 'Aklındaki soruyu, sorduğun anın haritasıyla cevaplar. Doğum bilgisi gerekmez.',
    evTitle: 'Yaklaşan Gökyüzü Olayları',
    nowLbl: 'Şu an gökyüzü', today: 'Bugün', tomorrow: 'Yarın', daysLeft: n => `${n} gün kaldı`, evErr: 'Gökyüzü olayları hesaplanamadı.', evTz: 'Saatler Türkiye saatiyle.',
    mute: 'Sesi aç', unmute: 'Sesi kapat',
    note2: 'Göz videosu: Pexels. Nebulalar: NASA, ESA, CSA, STScI – James Webb ve Hubble (CC BY 4.0). Gezegen, Ay, Güneş ve Samanyolu dokuları: Solar System Scope (CC BY 4.0). Plüton haritası: NASA/JHUAPL/SwRI (kamu malı).'
  },
  en: {
    langGroup: 'Language', menuOpen: 'Open menu', menuClose: 'Close menu', brand: 'Zodiac', navLabel: 'Main menu',
    navConsult: 'Consultations', navChart: 'Birth Chart Calculator', navSigns: 'Signs', navPlanets: 'Planets', navNode: 'North Node', navVoc: 'Void of Course Moon', navBeauty: 'Beauty Calendar', navBlog: 'Blog Posts',
    navContact: 'Contact', navFoot: 'Draft · menu links are empty',
    sagiLabel: 'Chat with Sagi', sagiSub: 'AI astrology assistant', sagiClose: 'Close chat', sagiPh: 'Ask Sagi a question', sagiSend: 'Send', sagiOpen: 'Open chat with the AI assistant Sagi',
    sagiTag: 'Ask the AI assistant', sagiNote: 'Sagi is an AI and can make mistakes.',
    sagiHello: 'Hi, I am Sagi ♐︎ the AI assistant of SKYCODE. I can answer your questions about signs and planets.',
    sagiTyping: 'Sagi is typing…', sagiErrBusy: 'That was a bit fast — could you write again in a minute?',
    sagiErrDown: 'I can’t reply right now, please try again a little later.',
    sagiConsentInfo: 'What you write to Sagi is sent to Google Gemini (outside Turkey) to prepare a reply; the chat is kept for 1 hour. Please do not share personal details such as your name, birth date or health.',
    sagiConsentA: 'I have read the ', sagiConsentLink: 'Data Protection Notice', sagiConsentB: ' and give my explicit consent to my messages being processed for this purpose and transferred abroad.',
    sagiConsentBtn: 'I agree',
    heroLabel: 'Opening show', stageLabel: 'Show: with the pointer over it, scroll the wheel up to move forward', pnavLabel: 'Planets',
    hint: 'Scroll the wheel up or press ▶', resume: 'Resume', play: 'Play', pause: 'Pause',
    badge: 'Draft · placeholder eye video', loading: 'Loading the sky', loadErr: 'Images could not be loaded',
    dotEye: 'Eye', dotMilky: 'Milky Way', dotZodiac: 'Zodiac',
    rules1: 'Rules', rulesN: 'Rules', join: ' & ',
    chartCtaTitle: 'Get Your Birth Chart for Free', chartCtaText: 'See the sky at the moment you were born: your planets, rising sign, houses and element balance.', chartCtaBtn: 'Get My Chart',
    consTitle: 'Consultations', consGo: 'Explore →',
    k1t: 'Birth Chart', k1d: 'The sky at the moment you were born: your character, your gifts and your path in this life.',
    k2t: 'Solar Return Chart', k2d: 'From one birthday to the next: the main themes of the year ahead.',
    k3t: 'Synastry Chart', k3d: 'Lays two charts over each other to show a relationship’s harmony and its tests.',
    k4t: 'Horary · Question Astrology', k4d: 'Answers the question on your mind with the chart of the moment you ask it. No birth data needed.',
    evTitle: 'Upcoming Sky Events',
    nowLbl: 'The sky right now', today: 'Today', tomorrow: 'Tomorrow', daysLeft: n => `in ${n} days`, evErr: 'Sky events could not be calculated.', evTz: 'Times are in Turkey time (UTC+3).',
    mute: 'Turn sound on', unmute: 'Turn sound off',
    note2: 'Eye video: Pexels. Nebulae: NASA, ESA, CSA, STScI – James Webb and Hubble (CC BY 4.0). Planet, Moon, Sun and Milky Way textures: Solar System Scope (CC BY 4.0). Pluto map: NASA/JHUAPL/SwRI (public domain).'
  }
};

export const PTXT = {
  tr: {
    sun: { n: 'Güneş', h: 'Özümüz', p: "Haritanın merkezidir; diğer bütün gezegenler ona hizmet eder. Kimliğimizi, irademizi, yaşam enerjimizi ve karar verme gücümüzü anlatır. Haritadaki yeri, parlamak, görünür olmak ve gerçek kimliğimize ulaşmak istediğimiz alanı gösterir.", k: 'Kimlik · İrade · Yaşam gücü' },
    mercury: { n: 'Merkür', h: 'Zihnin habercisi', p: "Nasıl düşündüğümüzü, öğrendiğimizi ve iletişim kurduğumuzu anlatır. Algımız, muhakememiz, kelimelerimiz ve günlük işlere bulduğumuz pratik çözümler Merkür'ün alanıdır. Sözler düşünceleri, düşünceler de hayatı şekillendirir.", k: 'İletişim · Akıl · Öğrenme' },
    venus: { n: 'Venüs', h: 'Sevgi dilimiz', p: "Neyi sevdiğimizi, neye değer verdiğimizi ve nelere çekildiğimizi gösterir. Aşk, uyum, estetik, öz değer ve bereket Venüs'ün konularıdır. Boğa'da dünyevi değerlere, Terazi'de ise ilişkilere ve insana yönelir.", k: 'Aşk · Değer · Uyum' },
    moon: { n: 'Ay', h: 'Ruhsal depomuz', p: "Duygularımızı, bilinçaltımızı ve en temel ihtiyaçlarımızı anlatır. Kendimizi nerede güvende ve ait hissettiğimizi, istemsizce hangi alışkanlıklara çekildiğimizi gösterir. Haritadaki yeri, en hassas ve korunmaya en çok ihtiyaç duyan tarafımızdır.", k: 'Duygu · Aidiyet · Hafıza' },
    mars: { n: 'Mars', h: 'İçimizdeki savaşçı', p: "Bizi harekete geçiren enerjiyi, cesaretimizi ve mücadele biçimimizi anlatır. İrademizi nasıl kullandığımızı, öfke ve rekabetle nasıl başa çıktığımızı gösterir. Haritada dokunduğu alanı hızlandırır; engel karşısında ayağa kalkma gücümüzdür.", k: 'Cesaret · Eylem · Mücadele' },
    jupiter: { n: 'Jüpiter', h: 'Büyük iyicil', p: "Genişlemenin, bolluğun, inancın ve adaletin gezegenidir. Bulunduğu alanı bir büyüteç gibi büyütür; orada fırsatlar ve ilahi bir koruma vardır. Neye inanırsak onu yaşarız; Jüpiter inançlarımızı geliştirmemiz için yol açar.", k: 'Bolluk · İnanç · Bilgelik' },
    saturn: { n: 'Satürn', h: 'Zamanın efendisi', p: "Sınırlarımızı, sorumluluklarımızı ve hayat derslerimizi anlatır. Zorlayarak öğretir, ama her zorluk bizi daha tecrübeli ve dayanıklı yapar. Haritada korktuğumuz alan, zamanla ustalaştığımız alana dönüşür.", k: 'Sınır · Sabır · Ustalık' },
    uranus: { n: 'Uranüs', h: 'Büyük uyandırıcı', p: "Ani değişimlerin, özgürlüğün ve yeniliğin gezegenidir. Mevcut düzene uymayı reddeder, kalıpları kırar ve geleceğe bakar. Haritadaki yeri, sezgisel aklımızla sıra dışı yollar bulduğumuz ve beklenmedik dönüşümler yaşadığımız alandır.", k: 'Özgürlük · Yenilik · Sezgi' },
    neptune: { n: 'Neptün', h: 'Sınırların ötesi', p: "Hayal gücünü, sezgiyi, ilhamı ve evrenle bir olma arzusunu anlatır. Bulunduğu yerde sınırlar çözülür; bu bazen ilham ve şifa, bazen de yanılgı ve hayal kırıklığı getirir. Teslimiyeti ve akışa bırakmayı öğretir.", k: 'İlham · Sezgi · Teslimiyet' },
    pluto: { n: 'Plüton', h: 'Küllerinden doğuş', p: "Derin dönüşümün, ölümün ve yeniden doğuşun gezegenidir. Bizi en derin korkularımızla yüzleştirir, çünkü en büyük gücümüz de oradadır. Eskiyi tamamen ortadan kaldırıp yeniye yer açar; Plüton'dan sonra hiçbir şey eskisi gibi olmaz.", k: 'Dönüşüm · Güç · Yeniden doğuş' }
  },
  en: {
    sun: { n: 'Sun', h: 'Our essence', p: "The centre of the chart; every other planet serves it. It speaks of our identity, our will, our life force and our power to decide. Its place in the chart shows where we want to shine, be seen and reach our true self.", k: 'Identity · Will · Life force' },
    mercury: { n: 'Mercury', h: 'Messenger of the mind', p: "It describes how we think, learn and communicate. Our perception, reasoning, words and the practical solutions we find for daily matters belong to Mercury. Words shape thoughts, and thoughts shape life.", k: 'Communication · Mind · Learning' },
    venus: { n: 'Venus', h: 'Our language of love', p: "It shows what we love, what we value and what we are drawn to. Love, harmony, beauty, self-worth and abundance are Venus's themes. In Taurus it turns to earthly values; in Libra, to relationships and people.", k: 'Love · Value · Harmony' },
    moon: { n: 'Moon', h: 'Our inner store', p: "It speaks of our emotions, our subconscious and our most basic needs. It shows where we feel safe and at home, and which habits we fall into without thinking. Its place in the chart is our most sensitive, most in need of protection side.", k: 'Emotion · Belonging · Memory' },
    mars: { n: 'Mars', h: 'The warrior within', p: "It describes the energy that moves us, our courage and the way we fight. It shows how we use our will and how we deal with anger and competition. It speeds up whatever it touches in the chart; it is our power to stand up in the face of obstacles.", k: 'Courage · Action · Struggle' },
    jupiter: { n: 'Jupiter', h: 'The great benefic', p: "The planet of expansion, abundance, faith and justice. Like a magnifying glass it enlarges the area it occupies, bringing opportunities and divine protection there. We live what we believe, and Jupiter opens the way for our beliefs to grow.", k: 'Abundance · Faith · Wisdom' },
    saturn: { n: 'Saturn', h: 'Lord of time', p: "It speaks of our limits, our responsibilities and our life lessons. It teaches through challenge, yet every challenge makes us more experienced and resilient. The area we fear in the chart becomes, in time, the area we master.", k: 'Limits · Patience · Mastery' },
    uranus: { n: 'Uranus', h: 'The great awakener', p: "The planet of sudden change, freedom and innovation. It refuses to fit the existing order, breaks patterns and looks to the future. Its place in the chart is where our intuitive mind finds unusual paths and where unexpected transformations happen.", k: 'Freedom · Innovation · Intuition' },
    neptune: { n: 'Neptune', h: 'Beyond the boundaries', p: "It speaks of imagination, intuition, inspiration and the longing to be one with the universe. Where it sits, boundaries dissolve; this brings inspiration and healing at times, illusion and disappointment at others. It teaches surrender and letting go into the flow.", k: 'Inspiration · Intuition · Surrender' },
    pluto: { n: 'Pluto', h: 'Rising from the ashes', p: "The planet of deep transformation, death and rebirth. It makes us face our deepest fears, because our greatest strength lies there too. It clears away the old completely to make room for the new; after Pluto, nothing stays the same.", k: 'Transformation · Power · Rebirth' }
  }
};
