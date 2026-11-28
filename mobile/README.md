# SKYCODE Mobil

Expo (React Native) uygulaması. Ayrıntılar ve çalıştırma: üst klasördeki `README.md` → "Mobil uygulama (Expo)".

| Dosya | İçerik |
|---|---|
| `src/app/index.tsx` | Katalog + kategori filtresi |
| `src/app/consult/[key].tsx` | Danışmanlık detayı |
| `src/app/order/[key].tsx` | Form 1: danışmanlık talebi |
| `src/app/contact.tsx` | Form 2: iletişim |
| `src/payload.ts` | Gönderilecek veri + gönderim öncesi kontrol (sunucu kurallarıyla aynı) |
| `src/api.ts` | Sunucu adresi (`EXPO_PUBLIC_API_URL`, varsayılan canlı site) |
| `__tests__/` | Verinin sitenin sunucu doğrulayıcısından geçtiğini deneyen testler |
