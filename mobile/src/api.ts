import { sendForm } from '@/lib/send';

// Uygulama, web sitesiyle aynı sunucuya gönderir; sunucu kontrol edip n8n'e iletir.
// Gizli anahtar uygulamada yok, yalnızca sunucuda. Yerel denemede EXPO_PUBLIC_API_URL ile değiştirilebilir.
export const API_URL = (process.env.EXPO_PUBLIC_API_URL || 'https://skycode-phi.vercel.app').replace(/\/+$/, '');

export const submitOrder = (payload: object) => sendForm(API_URL + '/api/order', payload);
export const submitContact = (payload: object) => sendForm(API_URL + '/api/contact', payload);
