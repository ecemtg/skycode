# SKYCODE

Astroloji sitesi: açılış gösterisi (göz → nebula → gezegenler → burçlar), danışmanlıklar, yaklaşan gökyüzü olayları ve yapay zekâ asistanı Sagi.

## Çalıştırma

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Yapı

| Klasör | İçerik |
|---|---|
| `app/(tr)` | Türkçe sayfalar (kök adres), `<html lang="tr">` |
| `app/(en)/en` | İngilizce sayfalar (`/en`), `<html lang="en">` |
| `components/show` | Açılış gösterisi: `Show.tsx` (React) + `engine.js` (three.js sahnesi ve zaman çizelgesi) |
| `components` | Banner ve menü (`Chrome`), `Sagi`, `Consultations`, `SkyEvents`, `Footer` |
| `lib/routes.ts` | Bütün adresler (TR/EN eşleri) |
| `lib/seo.ts` | Başlık, açıklama, canonical, hreflang, Open Graph |
| `lib/content.js` | Site metinleri (TR/EN) ve gezegen açıklamaları |
| `lib/sky.js` | Gökyüzü olayları ve şu anki gezegen konumları (Astronomy Engine) |

## Ortam değişkenleri

`.env.local` (repoya girmez):

- `NEXT_PUBLIC_SITE_URL`: sitenin asıl adresi.

## Kaynaklar ve lisanslar

- Göz videosu: Pexels
- Nebulalar: NASA, ESA, CSA, STScI (James Webb, Hubble), CC BY 4.0
- Gezegen, Ay, Güneş ve Samanyolu dokuları: Solar System Scope, CC BY 4.0
- Plüton haritası: NASA/JHUAPL/SwRI, kamu malı
- Gökyüzü hesabı: [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT)
