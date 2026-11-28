import type { Lang } from './routes';

// Yasal sayfaların metinleri (KVKK, Gizlilik, Çerez). Ödev/demo için "SKYCODE" adıyla ve örnek e-postayla yazıldı;
// site gerçek satışa açılırken veri sorumlusunun gerçek adı/adresi ve iletişim bilgileri eklenmeli, metinler bir hukukçuya gösterilmeli.
export const CONTROLLER = 'SKYCODE';
export const LEGAL_EMAIL = 'kvkk@skycode.example';
export const UPDATED = { tr: '27 Kasım 2026', en: '27 November 2026' };

export type LegalKey = 'kvkk' | 'privacy' | 'cookies';
type Section = { h: string; p?: string[]; list?: string[] };
export type LegalDoc = { intro: string; sections: Section[] };

const mail = LEGAL_EMAIL;

export const LEGAL: Record<LegalKey, Record<Lang, LegalDoc>> = {
  kvkk: {
    tr: {
      intro: `Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) 10. maddesi uyarınca, veri sorumlusu sıfatıyla ${CONTROLLER} tarafından, sitedeki formlar ve sohbet asistanı aracılığıyla toplanan kişisel verilerin nasıl işlendiğini açıklamak için hazırlanmıştır.`,
      sections: [
        { h: '1. Veri sorumlusu', p: [`Veri sorumlusu: ${CONTROLLER}. İletişim: ${mail}`] },
        {
          h: '2. Hangi verileri işliyoruz?',
          list: [
            'Kimlik ve iletişim: ad soyad, e-posta adresi, telefon numarası.',
            'Danışmanlık bilgileri: doğum tarihi, doğum saati, doğum yeri, yaşadığın yer; sinastri talebinde diğer kişinin adı, doğum bilgileri ve ilişki türü; horary talebinde sorun ve bulunduğun yer.',
            'Mesaj içeriği: iletişim formunda seçtiğin konu ve yazdığın mesaj.',
            'Sohbet içeriği: Sagi asistanına yazdıkların ve verilen yanıtlar.',
            'Teknik bilgiler: kötüye kullanımı önlemek için kısa süreli tutulan IP adresi ve isteğin zamanı.',
          ],
        },
        {
          h: '3. Hangi amaçlarla?',
          list: [
            'Danışmanlık talebini almak, haritanı hazırlamak ve seninle iletişime geçmek.',
            'İletişim formundan gelen mesajlara yanıt vermek.',
            'Aynı konuda cevaplanmamış bir talebin varken tekrar talep oluşturulmasını önlemek.',
            'Sohbet asistanının sorularına yanıt vermesi ve konuşmanın bağlamını hatırlaması.',
            'Sitenin güvenliğini sağlamak, aşırı ve otomatik istekleri engellemek.',
          ],
        },
        {
          h: '4. Hukuki sebep',
          p: [
            'Verilerin, talep ettiğin hizmetin sunulması (KVKK m.5/2-c, sözleşmenin kurulması ve ifası), sitenin güvenliğine ilişkin meşru menfaatimiz (m.5/2-f) ve formlarda verdiğin açık rıza (m.5/1) hukuki sebeplerine dayanılarak işlenir. Doğum bilgileri KVKK anlamında özel nitelikli kişisel veri değildir; yine de yalnızca danışmanlık için kullanılır.',
            'Sinastri talebinde diğer kişinin bilgilerini paylaşıyorsan, bunun için o kişinin iznini aldığını kabul etmiş olursun.',
          ],
        },
        {
          h: '5. Veriler kimlere aktarılır?',
          p: ['Veriler satılmaz ve reklam amacıyla paylaşılmaz. Hizmetin yürütülmesi için yalnızca şu hizmet sağlayıcılar kullanılır:'],
          list: [
            'Barındırma: Vercel (sitenin çalıştığı sunucular).',
            'Otomasyon: n8n (formların işlendiği akışlar).',
            'Kayıt ve e-posta: Google (Google E-Tablolar, Gmail).',
            'Yapay zekâ: Google Gemini (kişisel e-posta taslağı ve sohbet yanıtları).',
            'Sohbet hafızası ve bilgi bankası: Redis ve vektör veritabanı hizmeti.',
            'Şehir arama: Open-Meteo (yalnızca arama kutusuna yazdığın şehir adı gönderilir).',
          ],
        },
        {
          h: '6. Yurt dışına aktarım',
          p: ['Yukarıdaki hizmet sağlayıcıların sunucularının bir kısmı yurt dışında bulunmaktadır. Formlardaki onay kutusunu işaretleyerek ya da Sagi penceresindeki “Onaylıyorum” düğmesine basarak verilerinin bu amaçla yurt dışına aktarılmasına açık rıza vermiş olursun (KVKK m.9).'],
        },
        {
          h: '7. Saklama süresi',
          p: ['Danışmanlık ve iletişim kayıtları, talebin tamamlanmasından itibaren en fazla 1 yıl saklanır, sonra silinir veya anonim hâle getirilir. Kötüye kullanım önleme amacıyla tutulan IP bilgisi birkaç dakika içinde silinir. Sohbet geçmişi son mesajdan 1 saat sonra kendiliğinden silinir; tarayıcı sekmesini kapattığında yeni bir sohbet başlar.'],
        },
        {
          h: '8. Hakların (KVKK m.11)',
          list: [
            'Kişisel verinin işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme,',
            'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,',
            'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,',
            'Eksik veya yanlış işlenmişse düzeltilmesini, şartları oluşmuşsa silinmesini veya yok edilmesini isteme,',
            'Bu işlemlerin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,',
            'Otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonuç çıkmasına itiraz etme,',
            'Kanuna aykırı işleme nedeniyle zarara uğraman hâlinde zararın giderilmesini talep etme.',
          ],
        },
        {
          h: '9. Başvuru',
          p: [`Haklarınla ilgili taleplerini ${mail} adresine e-postayla iletebilirsin. Başvurun en geç 30 gün içinde ücretsiz olarak yanıtlanır. Açık rızanı dilediğin zaman geri alabilirsin.`],
        },
      ],
    },
    en: {
      intro: `This notice explains, under Article 10 of the Turkish Personal Data Protection Law No. 6698 (KVKK), how ${CONTROLLER}, as data controller, processes the personal data collected through the forms and the chat assistant on this site.`,
      sections: [
        { h: '1. Data controller', p: [`Data controller: ${CONTROLLER}. Contact: ${mail}`] },
        {
          h: '2. What data we process',
          list: [
            'Identity and contact: full name, email address, phone number.',
            'Consultation details: date, time and place of birth, where you live; for synastry, the other person’s name, birth details and the relationship; for horary, your question and where you are.',
            'Message content: the topic you choose and the message you write on the contact form.',
            'Chat content: what you write to the Sagi assistant and its replies.',
            'Technical data: IP address and request time, kept briefly to prevent abuse.',
          ],
        },
        {
          h: '3. Why we process it',
          list: [
            'To receive your consultation request, prepare your chart and get in touch with you.',
            'To reply to messages sent through the contact form.',
            'To prevent a new request on the same topic while an earlier one is still unanswered.',
            'To let the chat assistant answer your questions and remember the context of the conversation.',
            'To keep the site secure and block excessive or automated requests.',
          ],
        },
        {
          h: '4. Legal basis',
          p: [
            'Your data is processed to provide the service you request (KVKK Art. 5/2-c), for our legitimate interest in keeping the site secure (Art. 5/2-f) and on the basis of the explicit consent you give on the forms (Art. 5/1). Birth details are not special category data under KVKK; even so, they are used only for the consultation.',
            'If you share another person’s details for a synastry request, you confirm that you have their permission.',
          ],
        },
        {
          h: '5. Who receives the data',
          p: ['Your data is never sold or shared for advertising. Only the following service providers are used to run the service:'],
          list: [
            'Hosting: Vercel (the servers the site runs on).',
            'Automation: n8n (the workflows that process the forms).',
            'Records and email: Google (Google Sheets, Gmail).',
            'AI: Google Gemini (personal email drafts and chat replies).',
            'Chat memory and knowledge base: Redis and a vector database service.',
            'City search: Open-Meteo (only the city name you type in the search box is sent).',
          ],
        },
        {
          h: '6. Transfers abroad',
          p: ['Some of these providers’ servers are located outside Turkey. By ticking the consent box on the forms or pressing “I agree” in the Sagi window, you give explicit consent to your data being transferred abroad for these purposes (KVKK Art. 9).'],
        },
        {
          h: '7. Retention',
          p: ['Consultation and contact records are kept for at most 1 year after your request is completed, then deleted or anonymised. IP data kept for abuse prevention is deleted within minutes. Chat history is deleted automatically 1 hour after the last message; closing the browser tab starts a new conversation.'],
        },
        {
          h: '8. Your rights (KVKK Art. 11)',
          list: [
            'To learn whether your personal data is processed and, if so, to request information about it,',
            'To learn the purpose of processing and whether it is used accordingly,',
            'To know the third parties, in Turkey or abroad, to whom it is transferred,',
            'To ask for it to be corrected if incomplete or inaccurate, and deleted or destroyed where the conditions are met,',
            'To ask for these actions to be notified to the third parties who received the data,',
            'To object to a result against you arising solely from automated analysis,',
            'To claim compensation if you suffer damage from unlawful processing.',
          ],
        },
        {
          h: '9. How to apply',
          p: [`You can send requests about your rights to ${mail}. Your request will be answered free of charge within 30 days at the latest. You can withdraw your consent at any time.`],
        },
      ],
    },
  },

  privacy: {
    tr: {
      intro: `${CONTROLLER} olarak gizliliğine önem veriyoruz. Bu politika, siteyi kullanırken hangi bilgilerin toplandığını, nasıl korunduğunu ve hangilerinin hiç toplanmadığını sade bir dille anlatır. Kişisel verilerin işlenmesine ilişkin ayrıntılar KVKK Aydınlatma Metni’nde yer alır.`,
      sections: [
        {
          h: 'Topladığımız bilgiler',
          list: [
            'Formlarda kendi isteğinle yazdığın bilgiler (ad, iletişim, doğum bilgileri, mesaj).',
            'Sagi asistanına yazdıkların.',
            'Kötüye kullanımı önlemek için kısa süreli tutulan IP adresi.',
          ],
        },
        {
          h: 'Toplamadığımız bilgiler',
          list: [
            'Reklam veya takip çerezleri kullanmıyoruz; sayfalar arasında seni izlemiyoruz.',
            'Ücretsiz doğum haritası aracına girdiğin bilgiler yalnızca tarayıcında hesaplanır, bize gönderilmez. Bilgiler ancak “yorum istiyorum” diyerek formu gönderirsen bize ulaşır.',
            'Üyelik sistemi yoktur; şifre veya ödeme bilgisi istemiyoruz.',
          ],
        },
        {
          h: 'Bilgilerini nasıl koruyoruz?',
          list: [
            'Site yalnızca şifreli bağlantı (HTTPS) üzerinden çalışır.',
            'Form bilgileri önce sitenin kendi sunucusunda kontrol edilir, ardından gizli bir anahtarla otomasyon sistemimize iletilir; bu adresler ve anahtarlar tarayıcıda hiçbir zaman görünmez.',
            'Kısa sürede çok fazla istek gönderen bağlantılar geçici olarak engellenir.',
            'Bilgilerine yalnızca danışmanlığı hazırlayan kişi erişebilir.',
          ],
        },
        {
          h: 'Yapay zekâ kullanımı',
          p: ['Talebinden sonra sana gönderilen ilk e-posta ve Sagi’nin yanıtları yapay zekâ (Google Gemini) yardımıyla hazırlanır. Sagi’nin yanıtları genel bilgi amaçlıdır; kişisel danışmanlığın yerini tutmaz. Danışmanlık yorumunun kendisi bir astrolog tarafından hazırlanır.'],
        },
        {
          h: 'Bağlantılar',
          p: ['“WhatsApp’tan yaz” düğmesi seni WhatsApp’a yönlendirir; orada yazdıkların WhatsApp’ın kendi gizlilik kurallarına tabidir.'],
        },
        {
          h: 'Çocuklar',
          p: ['Danışmanlık hizmetleri 18 yaşından büyükler içindir. 18 yaşından küçüklerin bilgileri ancak velilerinin izniyle paylaşılmalıdır.'],
        },
        {
          h: 'Değişiklikler ve iletişim',
          p: [`Bu politika güncellendiğinde sayfanın altındaki tarih değişir. Sorularını ${mail} adresine iletebilirsin.`],
        },
      ],
    },
    en: {
      intro: `At ${CONTROLLER} we care about your privacy. This policy explains in plain language what information is collected while you use the site, how it is protected and what is never collected. Details on personal data processing are in the Data Protection Notice.`,
      sections: [
        {
          h: 'What we collect',
          list: [
            'The information you choose to write on the forms (name, contact details, birth details, message).',
            'What you write to the Sagi assistant.',
            'Your IP address, kept briefly to prevent abuse.',
          ],
        },
        {
          h: 'What we do not collect',
          list: [
            'We use no advertising or tracking cookies, and we do not follow you across pages.',
            'The details you enter in the free birth chart tool are calculated in your browser only and are not sent to us. They reach us only if you send the form by asking for a reading.',
            'There are no user accounts; we never ask for passwords or payment details.',
          ],
        },
        {
          h: 'How we protect your information',
          list: [
            'The site runs only over an encrypted connection (HTTPS).',
            'Form data is first checked on the site’s own server, then passed to our automation system with a secret key; these addresses and keys are never visible in your browser.',
            'Connections sending too many requests in a short time are temporarily blocked.',
            'Only the person preparing your consultation can access your details.',
          ],
        },
        {
          h: 'Use of AI',
          p: ['The first email you receive after a request and Sagi’s replies are prepared with the help of AI (Google Gemini). Sagi’s replies are general information and do not replace a personal consultation. The consultation reading itself is prepared by an astrologer.'],
        },
        {
          h: 'Links',
          p: ['The “Message us on WhatsApp” button takes you to WhatsApp; what you write there is subject to WhatsApp’s own privacy rules.'],
        },
        {
          h: 'Children',
          p: ['Consultations are for people over 18. Details of anyone under 18 should only be shared with their parent’s or guardian’s permission.'],
        },
        {
          h: 'Changes and contact',
          p: [`When this policy is updated, the date at the bottom of the page changes. You can send questions to ${mail}.`],
        },
      ],
    },
  },

  cookies: {
    tr: {
      intro: 'Çerezler, bir sitenin tarayıcına kaydettiği küçük metin dosyalarıdır. Bu sayfa, SKYCODE’un çerezleri nasıl kullandığını açıklar.',
      sections: [
        {
          h: 'Kısaca',
          p: ['SKYCODE şu anda reklam, analiz veya takip çerezi kullanmaz. Bu yüzden sitede çerez onay penceresi göstermiyoruz.'],
        },
        {
          h: 'Kullanılabilecek zorunlu kayıtlar',
          list: [
            'Sohbet oturumu: Sagi ile konuşurken, aynı sekmede sayfadan sayfaya geçtiğinde konuşmanın devam edebilmesi için tarayıcında rastgele bir oturum numarası, sohbet mesajları ve sohbet için verdiğin onay tutulur. Bunlar seni tanımlamaz, sadece sohbet için kullanılır ve sekmeyi kapattığında silinir.',
            'Barındırma ve güvenlik: Sitenin çalıştığı altyapı, güvenlik ve trafik dağıtımı için teknik olarak zorunlu kayıtlar kullanabilir.',
          ],
          p: ['Bu kayıtlar sitenin çalışması için gereklidir ve KVKK kapsamında ayrıca onay gerektirmez.'],
        },
        {
          h: 'Dış hizmetler',
          p: ['Şehir arama kutusu Open-Meteo hizmetine yalnızca yazdığın şehir adını gönderir ve çerez kaydetmez. “WhatsApp’tan yaz” düğmesine bastığında WhatsApp kendi çerezlerini kullanabilir.'],
        },
        {
          h: 'Çerezleri nasıl kontrol edersin?',
          p: ['Tarayıcının ayarlarından kayıtlı çerezleri ve site verilerini görebilir, silebilir veya engelleyebilirsin. Zorunlu kayıtları engellersen sohbet, sayfa değiştirdiğinde sıfırlanabilir.'],
        },
        {
          h: 'Değişiklikler',
          p: [`İleride analiz veya başka amaçlarla çerez kullanmaya başlarsak bu sayfayı güncelleyecek ve kullanmadan önce onayını isteyeceğiz. Sorularını ${mail} adresine iletebilirsin.`],
        },
      ],
    },
    en: {
      intro: 'Cookies are small text files a website stores in your browser. This page explains how SKYCODE uses them.',
      sections: [
        {
          h: 'In short',
          p: ['SKYCODE currently uses no advertising, analytics or tracking cookies. That is why the site shows no cookie consent banner.'],
        },
        {
          h: 'Strictly necessary storage that may be used',
          list: [
            'Chat session: while you talk to Sagi, a random session number, the chat messages and your consent to the chat are kept in your browser so the conversation can continue as you move between pages in the same tab. They do not identify you, are used only for the chat and are deleted when you close the tab.',
            'Hosting and security: the infrastructure the site runs on may use technically necessary records for security and traffic distribution.',
          ],
          p: ['These are needed for the site to work and do not require separate consent.'],
        },
        {
          h: 'External services',
          p: ['The city search box sends only the city name you type to Open-Meteo and stores no cookies. When you press “Message us on WhatsApp”, WhatsApp may use its own cookies.'],
        },
        {
          h: 'How to control cookies',
          p: ['You can view, delete or block stored cookies and site data in your browser settings. If you block necessary storage, the chat may reset when you change pages.'],
        },
        {
          h: 'Changes',
          p: [`If we start using cookies for analytics or other purposes, we will update this page and ask for your consent first. You can send questions to ${mail}.`],
        },
      ],
    },
  },
};
