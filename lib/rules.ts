// Form kuralları: hem tarayıcıdaki kontrol (OrderForm, ContactForm) hem sunucu (lib/server/validate.ts) bunları kullanır.
// Böylece tarayıcının geçirdiği bir bilgiyi sunucu reddetmez (tests/rules.test.ts).

export const TEXT_MAX = 120; // ad ve yer alanları
export const EMAIL_MAX = 254;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// E-posta: baştaki/sondaki boşluk ve büyük harf önemli değil
export const okEmail = (v: string) => { const x = v.trim().toLowerCase(); return x.length <= EMAIL_MAX && EMAIL.test(x); };

// Telefon: boşluk, parantez ve tire serbest; + yalnızca başta; 10–15 rakam
export const okPhone = (v: string) => /^\+?\d{10,15}$/.test(v.trim().replace(/[\s()-]/g, ''));

// Metin: baştaki/sondaki boşluklar sayılmadan min–max karakter
export const okText = (v: string, min: number, max = TEXT_MAX) => { const x = v.trim(); return x.length >= min && x.length <= max; };
