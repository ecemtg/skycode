# SKYCODE Mobil (Expo) — Tasarım

## Amaç
Ödevin mobil şartı: Expo Go'da açılan uygulamada **katalog + Form 1 (danışmanlık talebi) + Form 2 (iletişim)**, web ile **aynı API**'yi (`/api/order`, `/api/contact`) kullanır, `source: "mobile"` gönderir.
Teslim 3 Aralık 2026. Kullanıcı kararı: teslime kadar yalnızca ödev şartları.

## Hedefler / hedef olmayanlar
- Hedef: Expo Go'da (kullanıcının iPhone'u) çalışan 4 ekran; formlar canlı siteye gider → n8n → Sheet/Gmail, tabloda `source=mobile`.
- Hedef olmayan: Sagi, doğum haritası aracı, burçlar/gezegenler, mağaza yayını (EAS Build), push bildirim, üyelik.
- Başarısızlık sayılır: web ile mobilin fiyat/alan/metin olarak farklılaşması; sunucunun reddettiği veri gönderilmesi; siteye/n8n'e değişiklik gerektirmesi.

## Yaklaşımlar
1. **Ayrı Expo projesi `skycode/mobile`, içerik `skycode/lib/consult.ts`'ten paylaşılır (Metro `watchFolders`)** — tek kaynak, web ile hep aynı. Bedel: Metro/TS ayarı biraz iş; Next'in tsconfig/eslint'i `mobile/`'ı dışlamalı. **Seçilen.**
2. Ayrı Expo projesi, içerik kopyalanır — en basit kurulum ama fiyat/alan değişince iki yerde güncelleme gerekir, farklılaşma riski.
3. Uygulama içinde WebView ile siteyi göstermek — hızlı ama "Expo versiyonu" şartının ruhuna uymaz, form/katalog yerel değil.

## Kararlar
- **Ekranlar:** Katalog (4 kart + Tümü/Kişisel/İlişki/Öngörü filtresi) → Danışmanlık detayı (başlık, kısa açıklama, fiyat, "Danışmanlık Al") → Form 1 (türe göre alanlar, `CONSULTS[key].fields`) · İletişim (Form 2: ad, e-posta, konu, mesaj).
- **Görünüş:** sitedeki palet (zemin `#070815`, yüzey `#11132A`, altın `#D9B77A`, ametist `#9B8BD9`, metin `#ECEAF5`, ikincil `#A3A4C2`), yazı tipleri Cormorant Garamond / Jost / IBM Plex Mono (`@expo-google-fonts`).
- **Form 1:** doğum tarihi/saati telefonun yerel seçicisiyle (`@react-native-community/datetimepicker`), gönderimde `YYYY-AA-GG` / `SS:DD`. Doğum/yaşanan/soru yeri **düz yazı**. İlişki türü seçim listesi. E-posta, telefon, KVKK onay kutusu + KVKK metnine bağlantı (sitedeki sayfayı tarayıcıda açar).
- **Form 2:** konu = "Genel soru" (`general`) ya da 4 paket ID'si.
- **Sunucu yanıtları:** 200 başarı · 400 hatalı alanlar (alan adlarına göre uyarı) · 409 "cevaplanmamış talebin var" · 429 "biraz bekle" · diğer/ağ hatası genel uyarı. Metinler web ile aynı anlamda.
- **Dil:** TR + EN (uygulama içinde TR/EN düğmesi; varsayılan TR). `lang` sunucuya gider.
- **API adresi:** `EXPO_PUBLIC_API_URL` (varsayılan `https://skycode-phi.vercel.app`). Gizli anahtar mobilde YOK; anahtar sunucuda.
- **Sürüm:** Expo Go App Store'da yalnız en son SDK'yı açar → en son SDK.
- **Kimlik:** uygulama adı "SKYCODE", `ios.bundleIdentifier` / `android.package` = `com.skycode.app` (mağaza için sonra değişebilir).
- **Konum:** `skycode/mobile/` (aynı repo). Next'in `tsconfig.json` ve eslint'i `mobile`'ı dışlar.

## Kurucuya bırakılanlar
Dosya/bileşen yapısı, gezinme kütüphanesi (Expo Router önerilir), kart/form ayrıntılı yerleşimi, hata metinlerinin tam sözcükleri (anlam yukarıdaki gibi).
