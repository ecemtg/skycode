# SKYCODE — yapay zekâ asistanı için çalışma notları

İki dilli (TR/EN) astroloji sitesi: Next.js 15 (Vercel) + Expo mobil (`mobile/`) + n8n otomasyonları (yerel Docker'da çalışır; dışa aktarılmış akışlar `n8n/` klasöründe).
Komutlar `package.json`'da, ortam değişkenleri `.env.example`'da, genel tanıtım `README.md`'de.

## Kullanıcıyla çalışma

- Kullanıcı Türkçe konuşur ve teknik terimleri her zaman bilmez: her yanıt Türkçe, sade, kısa; ne değiştiğini gündelik dille özetle.
- Önce konuş, sonra yap. İstenen işin dışındaki değişiklikleri öner, onayla yap.
- Ziyaretçiye görünen her metin (sayfa yazıları, e-posta, hata mesajları) önce taslak olarak gösterilir, onaydan sonra siteye girer. Kullanıcının onaylamadığı vaat ya da cümle ekleme.
- Değişikliği gösterirken canlı linki ya da ekran görüntüsünü ver; kullanıcı görerek karar veriyor.
- Canlıya alma (main'e push → Vercel otomatik yayın) yalnız kullanıcı "yayına al" deyince.

## Sabit kararlar

- **Adresler:** Türkçe kökte, İngilizce `/en` altında; adreslerde Türkçe karakter yok. Bütün adresler ve TR↔EN eşleri tek yerde: `lib/routes.ts` (yeni sayfa = `ROUTES` + `lib/ui.ts` `PAGES` + iki `app/` sayfası).
- **Metinler** `lib/` altında TR/EN birlikte durur (`content.js`, `signs.ts`, `planets.ts`, `voc-text.ts`, `motto.ts`, `legal.ts`); mobil uygulama da aynı dosyaları kullanır.
- **Saatler Türkiye saatiyle** (Europe/Istanbul, 2016'dan beri sabit UTC+3) ve sayfada bunu söyleyen bir not bulunur.
- **Ders materyali eğitmene aittir:** ham dosyalar repoya girmez; site metinleri kendi cümlelerimizle yazılır. Kişisel veri (gerçek kişilerin doğum bilgileri, e-posta, tablo kimlikleri) repoya ve özet dosyalarına girmez.
- **Güzellik takvimi yöntem öğretmez:** sayfada hangi günün uygun olduğu yazar, kuralın nedeni yazmaz (kullanıcı kararı).
- **Ay boşlukta = modern yöntem:** Güneş…Plüton, 5 büyük açı (`lib/voc.js`); Cafe Astrology ile karşılaştırılarak doğrulandı (`tests/voc.test.ts`). Ay Boşlukta takvimi yalnız içinde bulunduğumuz ayı gösterir.

## Gökyüzü hesabı (Astronomy Engine) tuzakları

- `A.Ecliptic(GeoVector(...))` (sürüm 2.1+) zaten **tarihin ekliptiğini** verir: üstüne presesyon ekleme (eskiden ekleniyordu, gezegenler ~0,37° kayıyordu). `Rotation_EQJ_ECL` ise J2000 verir; Ay düğümü bu yüzden presesyonla düzeltilir (`lib/chart.js`).
- Bütün hesaplar tarayıcıda yapılır (`import('astronomy-engine')` geç yüklenir); ana sayfada gösteri takılmasın diye birkaç yüz ms gecikmeyle başlar.
- Hesap kodu değişince testi gerçek bir kaynakla karşılaştırarak yaz (ör. efemeris, Cafe Astrology), yalnız "çalışıyor mu" diye değil.

## Formlar ve n8n

- Akış: form → `/api/order` `/api/contact` `/api/chat` (sunucuda yeniden doğrulama `lib/server/validate.ts`, IP başına dakikada 10 istek, 10 KB sınırı) → `X-Skycode-Secret` başlığıyla n8n webhook. Webhook adresleri ve anahtar yalnız sunucuda.
- n8n `{"status":"pending"}` dönerse site 409 + "cevaplanmamış talebin var" der; n8n 15 sn'de cevap vermezse 504 `timeout`.
- n8n kullanıcının bilgisayarında (Docker `n8n-bootcamp`), canlı siteye Cloudflare quick tunnel ile bağlı. Tünel adresi değişirse Vercel'de **3** değişken güncellenir: `N8N_ORDER_WEBHOOK_URL`, `N8N_CONTACT_WEBHOOK_URL`, `N8N_CHAT_WEBHOOK_URL`.
- Sunucu doğrulayıcısını değiştirirsen mobil testleri de çalıştır (`cd mobile && npm test`): mobilin gönderdiği veri aynı doğrulayıcıdan geçer.

## Windows ortamı

- Commit ve git işleri Git Bash ile (PowerShell'de git uyarıları komutu düşürüyor). Satır sonu uyarıları (LF→CRLF) zararsız.
- `npm run build` öncesi çalışan dev sunucusunu **tamamen** kapat (3001'deki süreci PID ile durdur); açık kalırsa `.next` bozulur.
- Mobilde paket kurulumu PowerShell'de `npm install` ile; Git Bash'te `npx expo install` npm yolu hatası veriyor.

## Bitirmeden önce

`npm test` ve `npx tsc --noEmit` temiz; görünen bir değişiklikse sayfayı tarayıcıda açıp kontrol et (TR ve EN).
