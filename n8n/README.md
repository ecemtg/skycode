# n8n akışları

SKYCODE'un n8n akışlarının dışa aktarılmış hâli. n8n'de **Workflows → Import from File** ile içe aktarılabilir.

| Dosya | Akış |
|---|---|
| `form1-danismanlik-talebi.json` | Form 1 (ödevdeki "Sipariş Ver"): webhook → ortak doğrulama → Google Tablo "Talepler" → Gemini e-posta metni → Gmail |
| `form2-iletisim-mesaji.json` | Form 2 (ödevdeki "Stok Bildirimi İste"): webhook → ortak doğrulama → Google Tablo "Mesajlar" |
| `ortak-dogrulama-alt-akis.json` | İki formun da çağırdığı alt akış: alan kontrolü + "cevaplanmamış talep var mı?" |
| `hata-yakalayici.json` | Hata akışı: hataları tablodaki "Hatalar" sekmesine yazar |
| `gunluk-ozet-telegram.json` | Her akşam 21:00: günün talepleri pakete göre gruplanır (Code + Loop) → Telegram |
| `sagi-sohbet.json` | Sagi: webhook → AI Agent (Gemini) + Qdrant aracı `ders_notlari` + Redis sohbet hafızası |
| `sagi-bilgi-yukleme.json` | RAG yükleme/bakım: ders notları → parçalama (800/100) → Gemini embedding → Qdrant (`konu: burc/gezegen` etiketi) |

Kişisel bilgiler çıkarıldı: Google Tablo kimliği `GOOGLE_SHEET_ID`, Telegram sohbet numarası `TELEGRAM_CHAT_ID` olarak bırakıldı. Kimlik bilgileri (Google, Gemini, Telegram, Qdrant, Redis, webhook anahtarı) dosyalarda yoktur; içe aktarınca n8n'de yeniden bağlanmalıdır.
