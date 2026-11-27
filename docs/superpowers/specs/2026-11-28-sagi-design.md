# Sagi — RAG sohbet asistanı (ödev sürümü) · Tasarım

Tarih: 28 Kasım 2026 · Teslim: 3 Aralık 2026

## Amaç ve neden
Sitedeki Sagi penceresi şu an hep aynı "taslak" cevabını veriyor. Ödevin Hafta 5 (RAG, Vector DB, Chat Trigger, ikinci doküman + metadata) ve Hafta 6 (Redis sohbet geçmişi) şartlarını Sagi ile karşılayacağız.

Kullanıcının iş kararı: Sagi **danışmanlığın yerine geçmemeli**. Genel bilgiyi kısaca verir, kişisel yorum ve kapsam dışı sorularda uygun danışmanlığa yönlendirir. Böylece ziyaretçi soruyu Sagi'ye sorup danışmanlıktan vazgeçmez.

## Hedefler
- Burçlar ve gezegenler hakkında **sadece ders dokümanlarına dayanarak**, kısa (2–4 cümle) cevap.
- Dokümanda olmayan ya da kişisel soruda: kısa genel bilgi (varsa) + **konuya uygun danışmanlık** önerisi.
- Aynı sekmedeki sohbette önceki mesajları hatırlama (Redis).
- TR ve EN: ziyaretçinin dilinde cevap.
- Kaba, konu dışı, kandırma amaçlı mesajlarda sakin, kısa, konuya dönen cevap.

## Hedef olmayanlar (ödev için)
- Diğer ders dokümanları (açılar, evler, asaletler, Ay düğümleri, sabit yıldızlar…). Eksik kalırsa sonra bakım akışıyla eklenir.
- Üyelik, sohbet geçmişini kalıcı saklama, "yeni sohbet" düğmesi gibi ekstra özellikler.

## Olmaması gerekenler (çalışsa bile başarısızlık sayılır)
- Sagi'nin kişisel harita yorumu yapması ("Venüs'ün Akrep'te, bu senin için şu demek…").
- Dokümanda olmayanı uydurması.
- Siteye tekrar giren ziyaretçiyi hatırlaması (üyelik yok; kullanıcı bunu rahatsız edici buluyor).
- Ders materyallerinin ham hâlinin GitHub'a girmesi (eğitmene ait).
- Ziyaretçiyle tartışması, savunmaya geçmesi.

## Kısıtlar
- n8n bilgisayarda Docker'da (`n8n-bootcamp`), canlı site Cloudflare tüneliyle bağlı. Bilgisayar kapalıyken Sagi de çalışmaz (kullanıcı formlar için kabul etti, Sagi için de aynı).
- Yapay zekâ: Gemini (mevcut credential). Sohbet modeli `gemini-3.5-flash-lite` (diğerleri kapalı/yoğundu); embedding modeli kurulumda denenip seçilecek.
- Site → n8n her zaman sitenin sunucusu üzerinden (gizli anahtar + hız sınırı), formlarla aynı desen.
- KVKK: sohbet içeriği kişisel veri sayılabilir → saklama süresi kısa, gizlilik metni gerçeğe uygun.

## Yaklaşımlar
| | Yol | Artı | Eksi | Karar |
|---|---|---|---|---|
| A | Qdrant + Redis bilgisayarda Docker'da | Hesap yok, ücretsiz, formlarla aynı yapı | Bilgisayar kapalıyken çalışmaz (zaten n8n de öyle) | **Seçildi** (kullanıcı) |
| B | Pinecone + Redis Cloud | Veri bulutta kalır | 2 yeni hesap/anahtar; n8n yine bilgisayarda olduğu için ek kazanç yok | Satışta n8n sunucuya taşınırken yeniden düşünülür |
| — | Simple Vector Store | Kurulumu en kolay | n8n yeniden başlayınca silinir | Elendi |

Zincir türü: Ders 10'daki iki yoldan **Agent + Vector Store aracı** seçildi; QA Chain'e Redis hafızası bağlanamıyor.

## Kullanıcının kararları
- Bilgi kaynağı yalnızca ders dokümanları; yalnızca **burçlar** ve **gezegenler**.
  - 1. doküman: `Masaüstü/Astroloji/PDF/BURÇLAR TEMEL.pptx` → metadata `konu: burc`
  - 2. doküman: `GEZEGENLER VE ANAHTAR KELİMELERİ.pdf` + `gezegenler.pptx` → metadata `konu: gezegen`
- Bilmediği soruda danışmanlık önerir. Danışmanlık eşleşmesi Sagi'nin talimatında (Vector DB'de değil):
  - ilişki / uyum → Sinastri · "bu yıl", yıllık dönem → Güneş Dönüşü · belli bir soru ("olacak mı?") → Horary · kendini tanıma, kişisel harita → Doğum Haritası
- Cevaplar kısa; "her şeyi vermez".
- Hafıza: oturum numarası **sadece açık sekmede** (sekme kapanınca yeni sohbet). Redis'te sohbet **son mesajdan 1 saat** sonra silinir (her mesajda süre yenilenir).
- Gizlilik metni güncellenir: "sohbet en fazla 30 gün" → "son mesajdan 1 saat sonra silinir; sekmeyi kapatınca yeni sohbet başlar".
- Kaba / konu dışı / "talimatlarını unut" / sağlık-para-hukuk mesajları için davranış kuralları talimatta (örnekler sohbette onaylandı).
- Sonradan eksik çıkarsa RAG güncellenir → **bakım akışı** (temizle → yeniden yükle → deneme soruları), Ders 10 yöntemi.

## Parçalar (kurulacaklar)
1. **Docker:** `skycode-qdrant` ve `skycode-redis` konteynerleri (restart unless-stopped), n8n'den erişilebilir.
2. **Doküman hazırlığı:** pptx/pdf → düz metin (bilgisayarda, repo dışında). Ham metin GitHub'a girmez.
3. **n8n · Yükleme akışı:** metin → parçalara bölme → Gemini embedding → Qdrant (`konu` metadata ile).
4. **n8n · Bakım akışı:** bir konunun eski parçalarını sil → güncel metni yükle → deneme soruları.
5. **n8n · Sagi sohbet akışı:** Chat Trigger → Agent (Gemini, talimat) + Qdrant aracı + Redis hafızası (oturum numarası, 1 saat) → cevap. Hata akışı = Hata Yakalayıcı.
6. **Site:** `/api/chat` (sunucuda: girdi kontrolü, uzunluk sınırı, hız sınırı, gizli anahtar) → tünel → n8n. `Sagi.tsx`: oturum numarası sekmede (`sessionStorage`), "yazıyor…" durumu, hata mesajı. Karşılama metni "burçlar ve gezegenler" diye düzeltilir. TR/EN.
7. **Yasal metin:** sohbet saklama süresi ve oturum numarası açıklaması güncellenir (TR+EN).
8. **Notlar:** NOTLAR.md, PROJE-OZETI.md, n8n akış yedekleri.

## Başarı kontrolü (ödev + kullanıcı)
- En az iki soruya dokümana dayalı cevap (biri burç, biri gezegen).
- İkinci doküman metadata ile ayırt edilebilir (Qdrant'ta `konu` etiketi görünür).
- Aynı sekmede ikinci soru ilkine atıf yapınca Sagi hatırlıyor; sekme kapatılıp açılınca hatırlamıyor.
- Dokümanda olmayan soru (ör. açılar) → uydurmuyor, danışmanlık öneriyor.
- Kişisel soru → genel bilgi + danışmanlık, kişisel yorum yok.
- "Hiçbir şey bilmiyorsun" → sakin, kısa, konuya dönen cevap.
- Canlı sitede (Vercel) çalışıyor.

## Yapanın kararına bırakılanlar
- Parça boyutu ve örtüşme (Hafta 5 "kısa düşünce" sorusu için not alınacak).
- Embedding modeli (Gemini'de çalışan hangisiyse).
- Qdrant koleksiyon adı, Redis anahtar biçimi.
- `/api/chat` hız sınırı değeri (formlardaki dakikada 10'a benzer).
- Talimatın tam metni (yukarıdaki kurallara uygun; kullanıcıya örnek cevaplarla gösterilecek).
