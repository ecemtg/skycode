// İletişim formu metinleri: web'deki components/ContactForm.tsx ile aynı (orada değişirse burada da değiştir).
export const CONTACT = {
  tr: {
    intro: 'Bir sorun mu var, ya da hangi danışmanlığın sana uygun olduğundan emin değil misin? Yaz, en kısa sürede dönelim.',
    name: 'Ad Soyad', email: 'E-posta', topic: 'Konu', topicPh: 'Seç', general: 'Genel soru',
    message: 'Mesajın', messagePh: 'Aklındakini yaz…',
    consentA: '', consentLink: 'KVKK Aydınlatma Metni', consentB: '’ni okudum; bilgilerimin mesajıma yanıt verilmesi için işlenmesine açık rıza veriyorum.',
    send: 'Gönder', or: 'Hızlıca yazmak mı istiyorsun?', waBtn: 'WhatsApp’tan yaz', wa: 'Merhaba, bir sorum var.',
    sending: 'Gönderiliyor…',
    fail: {
      pending: 'Bu konuda henüz cevaplanmamış bir mesajın var. Cevabımızı e-postana göndereceğiz; eklemek istediğin bir şey varsa WhatsApp’tan yazabilirsin.',
      rate_limit: 'Çok kısa sürede çok fazla deneme yapıldı. Lütfen bir dakika sonra tekrar dene.',
      invalid: 'Bazı bilgiler geçersiz görünüyor, işaretli alanları kontrol et.',
      timeout: 'Mesajın bize ulaşmış olabilir ama onay alamadık. Tekrar göndermeden önce birkaç dakika bekle.',
      unavailable: 'Şu an mesajını iletemedik. Lütfen biraz sonra tekrar dene ya da WhatsApp’tan yaz.',
    },
    doneTitle: 'Mesajın alındı ✦', doneText: 'Teşekkürler {name}. En kısa sürede e-postayla dönüş yapacağız.', again: 'Yeni mesaj yaz',
    err: {
      name: 'Adını ve soyadını yaz.', email: 'Geçerli bir e-posta adresi yaz.', topic: 'Bir konu seç.',
      message: 'Mesajını biraz daha açık yaz (en az 10 karakter).', consent: 'Devam etmek için onay gerekli.',
    },
  },
  en: {
    intro: 'Have a question, or not sure which consultation suits you? Write to us and we will get back to you soon.',
    name: 'Full name', email: 'Email', topic: 'Topic', topicPh: 'Choose', general: 'General question',
    message: 'Your message', messagePh: 'Write what is on your mind…',
    consentA: 'I have read the ', consentLink: 'Data Protection Notice', consentB: ' and give my explicit consent to my data being processed to reply to my message.',
    send: 'Send', or: 'Want to write quickly?', waBtn: 'Message us on WhatsApp', wa: 'Hello, I have a question.',
    sending: 'Sending…',
    fail: {
      pending: 'You already have an unanswered message on this topic. We will reply to your email; if you would like to add something, message us on WhatsApp.',
      rate_limit: 'Too many attempts in a short time. Please try again in a minute.',
      invalid: 'Some details look invalid, please check the highlighted fields.',
      timeout: 'Your message may have reached us, but we could not get a confirmation. Please wait a few minutes before sending it again.',
      unavailable: 'We could not send your message right now. Please try again shortly or message us on WhatsApp.',
    },
    doneTitle: 'Message received ✦', doneText: 'Thank you {name}. We will reply by email soon.', again: 'Write a new message',
    err: {
      name: 'Please enter your full name.', email: 'Please enter a valid email address.', topic: 'Please choose a topic.',
      message: 'Please write your message a little more clearly (at least 10 characters).', consent: 'Your consent is required to continue.',
    },
  },
} as const;
