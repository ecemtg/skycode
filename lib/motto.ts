import type { Lang } from './routes';

// Ana sayfa şeridi: Güneş'in mevsimi ("İyi ki doğdunuz …") + Ay'ın burcuna göre günün mottosu.
// Mottolar TASLAK (Proje1-Odev/motto-taslak.md) — kullanıcı onayı bekliyor. Her burca motto eklemek serbest.
export const MOTTO: Record<Lang, string[][]> = {
  tr: [
    ['Bugün ilk adımı sen at.', 'Cesaret, beklemeyi bırakınca gelir.', 'Enerjini tek bir hedefe ver.'],
    ['Acele etme; sağlam olan yavaş büyür.', 'Bugün kendine ve sofrana iyi bak.', 'Sahip olduklarının kıymetini bil.'],
    ['Merak ettiğini sor.', 'Bir sohbet her şeyi değiştirebilir.', 'Bugün dinlemek de konuşmak kadar değerli.'],
    ['Kendine de şefkatle yaklaş.', 'Evine ve sevdiklerine vakit ayır.', 'Duyguların yol gösteriyor, dinle.'],
    ['Bugün parlamaktan çekinme.', 'Kalbinden geleni yap.', 'Cömertlik en güzel taçtır.'],
    ['Küçük bir düzen, büyük bir ferahlık getirir.', 'Mükemmel değil, iyi yeterli.', 'Bugün bir işi gerçekten bitir.'],
    ['Denge, iki tarafı da duymakla başlar.', 'Güzel bir söz bugün bir kapı açar.', 'Kendine karşı da adil ol.'],
    ['Derine bak; cevap yüzeyde değil.', 'Bırakman gereken bir şey varsa bugün bırak.', 'Güç, dönüştürebildiğin yerdedir.'],
    ['Ufkunu genişlet, yeni bir şey öğren.', 'Umut yolun yarısıdır.', 'Bugün bir “evet” seni uzağa götürebilir.'],
    ['Bugün attığın sağlam adım yarının temeli.', 'Sabır da bir emektir.', 'Sorumluluk aldıkça güçlenirsin.'],
    ['Farklı olmaktan çekinme.', 'Fikirler paylaşınca büyür.', 'Bugün alışkanlığın dışına bir adım at.'],
    ['Sezgine güven.', 'Bugün hayal kurmaya izin ver.', 'Şefkat önce kendine.'],
  ],
  en: [
    ['Take the first step today.', 'Courage comes when you stop waiting.', 'Put your energy into one goal.'],
    ['No rush; what is solid grows slowly.', 'Look after yourself and your table today.', 'Value what you already have.'],
    ['Ask what you are curious about.', 'One conversation can change everything.', 'Listening is worth as much as talking today.'],
    ['Treat yourself with kindness too.', 'Make time for home and loved ones.', 'Your feelings are guiding you; listen.'],
    ['Don’t be shy to shine today.', 'Do what comes from the heart.', 'Generosity is the finest crown.'],
    ['A little order brings a lot of ease.', 'Not perfect; good is enough.', 'Truly finish one thing today.'],
    ['Balance starts with hearing both sides.', 'A kind word opens a door today.', 'Be fair to yourself as well.'],
    ['Look deeper; the answer isn’t on the surface.', 'If something needs letting go, let it go today.', 'Strength lies in what you can transform.'],
    ['Widen your horizon; learn something new.', 'Hope is half the journey.', 'One “yes” today could take you far.'],
    ['A solid step today is tomorrow’s foundation.', 'Patience is work too.', 'You grow stronger as you take responsibility.'],
    ['Don’t be afraid to be different.', 'Ideas grow when shared.', 'Step outside your routine today.'],
    ['Trust your intuition.', 'Let yourself dream today.', 'Compassion starts with yourself.'],
  ],
};

export const SIGN_SYM = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const PLURAL_TR = ['Koçlar', 'Boğalar', 'İkizler', 'Yengeçler', 'Aslanlar', 'Başaklar', 'Teraziler', 'Akrepler', 'Yaylar', 'Oğlaklar', 'Kovalar', 'Balıklar'];
const PLURAL_EN = ['Ariens', 'Taureans', 'Geminis', 'Cancerians', 'Leos', 'Virgos', 'Librans', 'Scorpios', 'Sagittarians', 'Capricorns', 'Aquarians', 'Pisceans'];
const LOC_TR = ["Koç'ta", "Boğa'da", "İkizler'de", "Yengeç'te", "Aslan'da", "Başak'ta", "Terazi'de", "Akrep'te", "Yay'da", "Oğlak'ta", "Kova'da", "Balık'ta"];
// "21 Aralık'a kadar": ek ay adına gelir
const MONTH_DAT_TR = ["Ocak'a", "Şubat'a", "Mart'a", "Nisan'a", "Mayıs'a", "Haziran'a", "Temmuz'a", "Ağustos'a", "Eylül'e", "Ekim'e", "Kasım'a", "Aralık'a"];

export const SEASON_TEXT = {
  tr: {
    season: (s: string) => `${s} mevsimi`, hb: (i: number) => `İyi ki doğdunuz ${PLURAL_TR[i]}!`,
    until: (d: number, m: number) => `${d} ${MONTH_DAT_TR[m]} kadar`, moon: (i: number, _name: string) => `Bugün Ay ${LOC_TR[i]}`,
  },
  en: {
    season: (s: string) => `${s} season`, hb: (i: number) => `Happy birthday, ${PLURAL_EN[i]}!`,
    until: (d: number, m: number) => `until ${d} ${new Intl.DateTimeFormat('en-GB', { month: 'long', timeZone: 'UTC' }).format(Date.UTC(2000, m, 1))}`,
    moon: (_i: number, name: string) => `Today the Moon is in ${name}`,
  },
};

// Aynı Ay burcunda geçen günlerde mottolar sırayla döner (Türkiye günü sayısına göre)
export const mottoFor = (lang: Lang, moonSign: number, now: number) => {
  const list = MOTTO[lang][moonSign], day = Math.floor((now + 3 * 36e5) / 864e5);
  return list[day % list.length];
};
