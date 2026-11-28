'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CONSULTS, waLink, type ConsultKey } from '@/lib/consult';
import { href, type Lang } from '@/lib/routes';
import { PAGES } from '@/lib/ui';
import { WaIcon } from './OrderForm';
import { sendForm, type SendError } from '@/lib/send';
import { EMAIL_MAX, okEmail, okText, TEXT_MAX } from '@/lib/rules';

// Form 2: İletişim formu (sayfanın içinde, pop-up değil).
// "Konu" seçimi danışmanlık paket kimliğini taşır (n8n'de doğrulanacak); genel sorular için "general".
// Önce tarayıcıda kontrol edilir, sonra /api/contact'a gönderilir (sunucuda tekrar kontrol + n8n).
type Key = 'name' | 'email' | 'topic' | 'message' | 'consent';
const ORDER: ConsultKey[] = ['birth', 'solar', 'synastry', 'horary'];

const T = {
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

const empty = { name: '', email: '', topic: '', message: '' };

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [v, setV] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState<Partial<Record<Key, string>>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<SendError | null>(null);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((o) => ({ ...o, [k]: e.target.value }));
    if (err[k]) setErr((o) => ({ ...o, [k]: undefined }));
  };

  function validate() {
    const e: Partial<Record<Key, string>> = {};
    if (!okText(v.name, 3)) e.name = t.err.name;
    if (!okEmail(v.email)) e.email = t.err.email;
    if (!v.topic) e.topic = t.err.topic;
    if (!okText(v.message, 10, 2000)) e.message = t.err.message;
    if (!consent) e.consent = t.err.consent;
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (busy) return;
    const e = validate();
    setErr(e);
    setFail(null);
    const bad = Object.keys(e)[0];
    if (bad) { document.getElementById('c-' + bad)?.focus(); return; }
    setBusy(true);
    const r = await sendForm('/api/contact', { ...v, consent, lang, source: 'web' });
    setBusy(false);
    if (r.ok) { setDone(true); return; }
    setFail(r.error);
    if (r.error === 'invalid') setErr(Object.fromEntries(r.fields.map((k) => [k, (t.err as Record<string, string>)[k] ?? t.fail.invalid])));
  }

  const reset = () => { setV(empty); setConsent(false); setErr({}); setFail(null); setDone(false); };
  const aria = (k: Key) => ({ id: 'c-' + k, 'aria-invalid': !!err[k] || undefined, 'aria-describedby': err[k] ? 'ce-' + k : undefined });
  const msg = (k: Key) => err[k] && <p className="msg" id={'ce-' + k}>{err[k]}</p>;
  const cls = (k: Key, wide = false) => 'fld' + (err[k] ? ' bad' : '') + (wide ? ' wide' : '');
  const req = <span className="req" aria-hidden="true"> *</span>;

  return (
    <article className="cpage">
      <nav className="crumb" aria-label="breadcrumb">
        <Link href={href('home', lang)}>SKYCODE</Link> / {PAGES.contact[lang].title}
      </nav>
      <h1>{done ? t.doneTitle : PAGES.contact[lang].title}</h1>

      {done ? (
        <div className="done" role="status">
          <p>{t.doneText.replace('{name}', v.name.trim().split(/\s+/)[0])}</p>
          <button type="button" className="cta" onClick={reset}>{t.again}</button>
        </div>
      ) : (
        <>
          <p>{t.intro}</p>
          <form className="cform" noValidate onSubmit={submit}>
            <div className="grid">
              <div className={cls('name')}>
                <label htmlFor="c-name">{t.name}{req}</label>
                <input {...aria('name')} maxLength={TEXT_MAX} value={v.name} onChange={set('name')} autoComplete="name" />
                {msg('name')}
              </div>
              <div className={cls('email')}>
                <label htmlFor="c-email">{t.email}{req}</label>
                <input {...aria('email')} type="email" maxLength={EMAIL_MAX} inputMode="email" autoComplete="email" value={v.email} onChange={set('email')} />
                {msg('email')}
              </div>
              <div className={cls('topic', true)}>
                <label htmlFor="c-topic">{t.topic}{req}</label>
                <select {...aria('topic')} value={v.topic} onChange={set('topic')}>
                  <option value="" disabled>{t.topicPh}</option>
                  <option value="general">{t.general}</option>
                  {ORDER.map((k) => <option key={k} value={CONSULTS[k].id}>{PAGES[k][lang].title}</option>)}
                </select>
                {msg('topic')}
              </div>
              <div className={cls('message', true)}>
                <label htmlFor="c-message">{t.message}{req}</label>
                <textarea {...aria('message')} rows={6} maxLength={2000} placeholder={t.messagePh} value={v.message} onChange={set('message')} />
                {msg('message')}
              </div>
            </div>
            <div className={'fld consent' + (err.consent ? ' bad' : '')}>
              <label className="chk">
                <input {...aria('consent')} type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErr((o) => ({ ...o, consent: undefined })); }} />
                <span>{t.consentA}<Link href={href('kvkk', lang)} target="_blank">{t.consentLink}</Link>{t.consentB}</span>
              </label>
              {msg('consent')}
            </div>
            {fail && <p className="form-fail" role="alert">{t.fail[fail]}</p>}
            <button type="submit" className="cta send" disabled={busy} aria-busy={busy}>{busy ? t.sending : t.send}</button>
          </form>
          <div className="wa">
            <span>{t.or}</span>
            <a className="wa-btn" href={waLink(t.wa)} target="_blank" rel="noopener noreferrer"><WaIcon />{t.waBtn}</a>
          </div>
        </>
      )}
    </article>
  );
}
