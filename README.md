# SKYCODE

Astroloji sitesi (TR/EN): açılış gösterisi (göz → nebula → gezegenler → burçlar), ücretsiz doğum haritası, danışmanlıklar, burçlar ve gezegenler, yaklaşan gökyüzü olayları, Ay boşlukta takvimi, güzellik takvimi, mevsim + günün mottosu ve yapay zekâ asistanı Sagi.

Canlı: https://skycode-phi.vercel.app · Yapay zekâ asistanıyla çalışma notları: `CLAUDE.md`

## Çalıştırma

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run build && npm start
npm test             # Vitest (tests/)
```

## Yapı

| Klasör | İçerik |
|---|---|
| `app/(tr)` | Türkçe sayfalar (kök adres), `<html lang="tr">` |
| `app/(en)/en` | İngilizce sayfalar (`/en`), `<html lang="en">` |
| `components/show` | Açılış gösterisi: `Show.tsx` (React) + `engine.js` (three.js sahnesi ve zaman çizelgesi) |
| `components` | Banner ve menü (`Chrome`), `Sagi`, `Consultations`, `Catalog` (danışmanlık kataloğu), `Signs` / `Planets` (burçlar, gezegenler; ortak `ScrollEntries`), `SkyEvents`, `SkyBand` (mevsim + motto), `VocCalendar` / `VocPage` (Ay boşlukta), `BeautyCalendar` / `BeautyPage` (güzellik), `BirthChartTool`, `OrderForm`, `ContactForm`, `Footer` |
| `app/api` | `order`, `contact`, `chat`: sunucuda doğrulama + hız sınırı, sonra n8n'e iletim (`lib/server/`) |
| `lib/routes.ts` | Bütün adresler (TR/EN eşleri) |
| `lib/seo.ts` | Başlık, açıklama, canonical, hreflang, Open Graph |
| `lib/content.js` | Site metinleri (TR/EN) ve gezegen açıklamaları |
| `lib/sky.js` | Gökyüzü olayları ve şu anki gezegen konumları (Astronomy Engine) |
| `lib/chart.js` | Doğum haritası hesabı (Placidus, gerçek Ay düğümü, Chiron) |
| `lib/voc.js`, `lib/beauty.js`, `lib/motto.ts` | Ay boşlukta dönemleri (modern yöntem), güzellik günleri, günün mottosu |
| `lib/signs.ts`, `lib/planets.ts`, `lib/legal.ts` | Burç, gezegen ve yasal sayfa metinleri |
| `tests/` | Hesaplar, doğrulama ve iş kuralları testleri |
| `n8n/` | n8n akışlarının dışa aktarılmış hâli (Form 1, Form 2, ortak doğrulama, hata yakalayıcı, günlük özet, Sagi sohbet, Sagi bilgi yükleme) |
| `scripts/` | `test:ratelimit` (hız sınırı denemesi), `n8n:haftalik` (n8n API ile haftalık kayıt sayısı) |

## Mobil uygulama (Expo)

`mobile/` klasöründe: katalog (filtreli), danışmanlık detayı, danışmanlık talebi (Form 1) ve iletişim (Form 2).
Formlar sitenin sunucusuna (`/api/order`, `/api/contact`) `source: "mobile"` ile gider; gizli anahtar uygulamada yoktur.
Danışmanlık içeriği, form metinleri ve gönderim kodu sitedeki `lib/` dosyalarından paylaşılır.

```bash
cd mobile
npm install
npx expo login       # Expo Go için gerekli (ücretsiz hesap, telefondaki Expo Go ile aynı hesap)
npx expo start       # telefonda Expo Go ile aç (aynı Wi-Fi)
npm test             # form verisinin sunucu kontrolünden geçtiğini dener
```

Yerel sunucuyla denemek için: `EXPO_PUBLIC_API_URL=http://<bilgisayarın-IP>:3000 npx expo start`.

## Ortam değişkenleri

`.env.local` (repoya girmez):

- `NEXT_PUBLIC_SITE_URL`: sitenin asıl adresi.
- `N8N_ORDER_WEBHOOK_URL`, `N8N_CONTACT_WEBHOOK_URL`, `N8N_CHAT_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`: n8n'e iletim (yalnız sunucuda).
- `N8N_API_KEY`, `N8N_API_URL`: `npm run n8n:haftalik` için (yalnız yerelde).
- `SITE_INDEXING`: boşsa site arama motorlarına kapalı (noindex); `on` ile açılır.

Açıklamalı liste: `.env.example`.

## Kaynaklar ve lisanslar

- Göz videosu: Pexels
- Nebulalar: NASA, ESA, CSA, STScI (James Webb, Hubble), CC BY 4.0
- Gezegen, Ay, Güneş ve Samanyolu dokuları: Solar System Scope, CC BY 4.0
- Plüton haritası: NASA/JHUAPL/SwRI, kamu malı
- Gökyüzü hesabı: [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT); Chiron: NASA/JPL Horizons
- Şehir arama: Open-Meteo Geocoding
- Gösteri müziği: Suno ile üretildi (ücretli hesap)
