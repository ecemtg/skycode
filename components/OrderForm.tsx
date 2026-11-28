'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { FORM, RELATIONS, formatPrice, solarPeriod, waLink, type Consult, type InfoField } from '@/lib/consult';
import { sendForm, type SendError } from '@/lib/send';
import { EMAIL_MAX, okEmail, okPhone, okText, TEXT_MAX } from '@/lib/rules';
import { href, type Lang } from '@/lib/routes';
import TimeInput, { TIME_RE } from './TimeInput';
import DateInput, { toISO } from './DateInput';

// Form 1: "Danışmanlık Al" butonu → pop-up form (ya da WhatsApp) → "talebin alındı".
// Alanlar danışmanlık türüne göre değişir (lib/consult.ts → fields).
// Önce tarayıcıda kontrol edilir, sonra /api/order'a gönderilir (sunucuda tekrar kontrol + n8n).
type Key = InfoField | 'email' | 'phone';
type ErrKey = Key | 'consent';
type Kind = 'text' | 'date' | 'time' | 'select' | 'textarea';

// Her alanın türü; "min" metin alanlarında en az karakter sayısı
const SPEC: Record<InfoField, { kind: Kind; min?: number; wide?: boolean }> = {
  name: { kind: 'text', min: 3, wide: true },
  birthDate: { kind: 'date' },
  birthTime: { kind: 'time' },
  birthPlace: { kind: 'text', min: 2 },
  livePlace: { kind: 'text', min: 2 },
  p2Name: { kind: 'text', min: 3, wide: true },
  p2BirthDate: { kind: 'date' },
  p2BirthTime: { kind: 'time' },
  p2BirthPlace: { kind: 'text', min: 2, wide: true },
  relation: { kind: 'select', wide: true },
  question: { kind: 'textarea', min: 10, wide: true },
  askPlace: { kind: 'text', min: 2, wide: true },
};
const LABEL: Partial<Record<InfoField, InfoField>> = { p2BirthDate: 'birthDate', p2BirthTime: 'birthTime', p2BirthPlace: 'birthPlace' };
const PLACE_PH: InfoField[] = ['birthPlace', 'livePlace', 'p2BirthPlace', 'askPlace'];
const empty = () => ({ email: '', phone: '' }) as Record<Key, string>;

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="wa-ic">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

export default function OrderForm({ c, lang, title, initial }: { c: Consult; lang: Lang; title: string; initial?: Partial<Record<Key, string>> }) {
  const f = FORM[lang];
  const dlg = useRef<HTMLDialogElement>(null);
  const [v, setV] = useState(() => ({ ...empty(), ...initial }));
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState<Partial<Record<ErrKey, string>>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState<SendError | null>(null);
  const today = new Date().toISOString().slice(0, 10);
  const val = (k: Key) => v[k] ?? '';
  const two = c.fields.includes('p2Name');

  const open = () => { if (done) { setV({ ...empty(), ...initial }); setConsent(false); setDone(false); } setFail(null); dlg.current?.showModal(); };
  const close = () => dlg.current?.close();

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((o) => ({ ...o, [k]: e.target.value }));
    if (err[k]) setErr((o) => ({ ...o, [k]: undefined }));
  };

  // Tarih ve saat kutuları değeri doğrudan verir (olay nesnesi değil)
  const setVal = (k: Key) => (t: string) => { setV((o) => ({ ...o, [k]: t })); if (err[k]) setErr((o) => ({ ...o, [k]: undefined })); };

  function validate() {
    const e: Partial<Record<ErrKey, string>> = {};
    for (const k of c.fields) {
      const s = SPEC[k], x = val(k).trim();
      const bad =
        s.kind === 'date' ? !toISO(x) || toISO(x) < '1900-01-01' || toISO(x) > today :
        s.kind === 'time' ? !TIME_RE.test(x) :
        s.kind === 'text' || s.kind === 'textarea' ? !okText(x, s.min ?? 1, s.kind === 'textarea' ? 1000 : TEXT_MAX) :
        !x;
      if (bad) e[k] = f.err[k];
    }
    if (!okEmail(val('email'))) e.email = f.err.email;
    if (!okPhone(val('phone'))) e.phone = f.err.phone;
    if (!consent) e.consent = f.err.consent;
    return e;
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (busy) return;
    const e = validate();
    setErr(e);
    setFail(null);
    const bad = Object.keys(e)[0];
    if (bad) { document.getElementById('f-' + bad)?.focus(); return; }

    // Tarihler YYYY-AA-GG, ilişki türü dilden bağımsız anahtar olarak gider.
    // Horary: sorunun zamanı = gönderildiği an (sunucu askedAt olarak ekler)
    const payload: Record<string, unknown> = { productId: c.id, email: val('email'), phone: val('phone'), consent, lang, source: 'web' };
    for (const k of c.fields) {
      const x = val(k).trim();
      payload[k] = SPEC[k].kind === 'date' ? toISO(x) : k === 'relation' ? RELATIONS[(f.relations as readonly string[]).indexOf(x)] : x;
    }
    setBusy(true);
    const r = await sendForm('/api/order', payload);
    setBusy(false);
    if (r.ok) { setDone(true); return; }
    setFail(r.error);
    if (r.error === 'invalid') setErr(Object.fromEntries(r.fields.map((k) => [k, (f.err as Record<string, string>)[k] ?? f.fail.invalid])));
  }

  const aria = (k: ErrKey) => ({ id: 'f-' + k, 'aria-invalid': !!err[k] || undefined, 'aria-describedby': err[k] ? 'e-' + k : undefined });

  function input(k: Key) {
    const common = { ...aria(k), value: val(k), onChange: set(k) };
    if (k === 'email') return <input {...common} type="email" autoComplete="email" inputMode="email" maxLength={EMAIL_MAX} />;
    if (k === 'phone') return <input {...common} type="tel" autoComplete="tel" inputMode="tel" placeholder={f.phonePh} />;
    const s = SPEC[k];
    if (s.kind === 'date') return <DateInput {...aria(k)} lang={lang} value={val(k)} onValue={setVal(k)} />;
    if (s.kind === 'time') return <TimeInput {...aria(k)} value={val(k)} onValue={setVal(k)} placeholder={lang === 'tr' ? 'SS:DD' : 'HH:MM'} />;
    if (s.kind === 'textarea') return <textarea {...common} rows={4} maxLength={1000} placeholder={f.questionPh} />;
    if (s.kind === 'select') return (
      <select {...common}>
        <option value="" disabled>{f.relationPh}</option>
        {f.relations.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>
    );
    return <input {...common} maxLength={TEXT_MAX} autoComplete={k === 'name' ? 'name' : undefined} placeholder={PLACE_PH.includes(k) ? f.birthPlacePh : undefined} />;
  }

  function field(k: Key) {
    const label = (f as unknown as Record<string, string>)[LABEL[k as InfoField] ?? k];
    // doğum yeri tek başına kalıyorsa tam genişlik (yanında yaşadığı yer yoksa)
    const wide = k in SPEC && (SPEC[k as InfoField].wide || (k === 'birthPlace' && !c.fields.includes('livePlace')));
    return (
      <div key={k} className={'fld' + (err[k] ? ' bad' : '') + (wide ? ' wide' : '')}>
        <label htmlFor={'f-' + k}>{label}<span className="req" aria-hidden="true"> *</span></label>
        {input(k)}
        {err[k] && <p className="msg" id={'e-' + k}>{err[k]}</p>}
      </div>
    );
  }

  const period = c.period && toISO(val('birthDate')) ? solarPeriod(toISO(val('birthDate')), lang) : '';

  return (
    <>
      <div className="cta-row">
        <button type="button" className="cta" onClick={open}>{f.cta}</button>
        <span className="price">{formatPrice(c.price, lang)}</span>
      </div>

      <dialog ref={dlg} className="modal" aria-labelledby="m-title" onClick={(e) => { if (e.target === dlg.current) close(); }}>
        <div className="modal-in">
          <button type="button" className="x" aria-label={f.close} onClick={close}>×</button>
          <h2 id="m-title">{done ? f.doneTitle : title}</h2>

          {done ? (
            <div className="done" role="status">
              <p>{f.doneText.replace('{name}', val('name').trim().split(/\s+/)[0])}</p>
              <button type="button" className="cta" onClick={close}>{f.close}</button>
            </div>
          ) : (
            <>
              <form noValidate onSubmit={submit}>
                <div className="grid">
                  {c.fields.map((k) => (
                    <FieldGroup key={k} head={two && k === 'name' ? f.you : two && k === 'p2Name' ? f.other : ''}>{field(k)}</FieldGroup>
                  ))}
                  {period && <p className="wide period" aria-live="polite">{f.period}: <b>{period}</b></p>}
                  {c.fields.includes('question') && <p className="wide period">{f.askNote}</p>}
                  <p className="wide contact-note">{f.contactNote}</p>
                  {field('email')}
                  {field('phone')}
                </div>
                <div className={'fld consent' + (err.consent ? ' bad' : '')}>
                  <label className="chk">
                    <input {...aria('consent')} type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErr((o) => ({ ...o, consent: undefined })); }} />
                    <span>{f.consentA}<Link href={href('kvkk', lang)} target="_blank">{f.consentLink}</Link>{f.consentB}</span>
                  </label>
                  {err.consent && <p className="msg" id="e-consent">{err.consent}</p>}
                </div>
                {fail && <p className="form-fail" role="alert">{f.fail[fail]}</p>}
                <button type="submit" className="cta send" disabled={busy} aria-busy={busy}>{busy ? f.sending : f.send}</button>
              </form>
              <div className="wa">
                <span>{f.or}</span>
                <a className="wa-btn" href={waLink(c.text[lang].wa)} target="_blank" rel="noopener noreferrer"><WaIcon />{f.waBtn}</a>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

// Sinastride "Senin bilgilerin" / "Diğer kişinin bilgileri" ara başlıkları
function FieldGroup({ head, children }: { head: string; children: React.ReactNode }) {
  return <>{head && <h3 className="wide group">{head}</h3>}{children}</>;
}
