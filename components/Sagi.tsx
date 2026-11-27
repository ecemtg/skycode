'use client';
import { useEffect, useRef, useState } from 'react';
import { I18N } from '@/lib/content';
import type { Lang } from '@/lib/routes';

// Sagi: her sayfada sağ altta sabit yapay zekâ asistanı. Mesajlar /api/chat → n8n (RAG + Redis hafıza).
// Oturum numarası yalnızca bu sekmede tutulur (sessionStorage): sekme kapanınca yeni sohbet başlar.
const SID_KEY = 'sagi-sid';
let memorySid = '';
function sessionId() {
  try {
    let id = sessionStorage.getItem(SID_KEY);
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(SID_KEY, id); }
    return id;
  } catch {
    return (memorySid ||= crypto.randomUUID()); // depolama kapalıysa: sayfa açık kaldıkça aynı numara
  }
}

// Ekrandaki mesajlar da aynı sekmede saklanır: TR/EN sayfaları ayrı düzen olduğu için dil değişince sayfa yeniden
// yükleniyor; mesajlar silinip Sagi (Redis) hatırlamaya devam ediyordu. Sekme kapanınca ikisi birlikte gider.
type Msg = { who: 'bot' | 'me'; text: string };
const MSG_KEY = 'sagi-msgs', MAX_SAVED = 40;
function loadMsgs(): Msg[] {
  try {
    const v = JSON.parse(sessionStorage.getItem(MSG_KEY) || '[]');
    return Array.isArray(v) ? v.filter(m => m && (m.who === 'bot' || m.who === 'me') && typeof m.text === 'string') : [];
  } catch { return []; }
}
function saveMsgs(m: Msg[]) {
  try { sessionStorage.setItem(MSG_KEY, JSON.stringify(m.slice(-MAX_SAVED))); } catch { /* depolama kapalı */ }
}

export default function Sagi({ lang }: { lang: Lang }) {
  const t = I18N[lang];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]); // yalnızca sohbet; karşılama mesajı her zaman o anki dilde başta gösterilir
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);
  const loaded = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => { setMsgs(loadMsgs()); }, []);
  // ilk çalışmada kaydetme: kayıtlı mesajlar henüz yüklenmeden boş listeyle üzerine yazılmasın
  useEffect(() => { if (!loaded.current) { loaded.current = true; return; } saveMsgs(msgs); }, [msgs]);
  useEffect(() => {
    if (open) input.current?.focus();
    // Açılış gösterisi Sagi açıkken durur, kapanınca devam eder (components/show/engine.js dinler)
    window.dispatchEvent(new CustomEvent('sagi', { detail: { open } }));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // Yeni cevap gelince cevabın BAŞINA kaydır (uzun cevapta en alta kayınca başı görünmüyordu); diğer durumlarda en alta.
  useEffect(() => {
    const el = log.current; if (!el) return;
    const last = el.lastElementChild as HTMLElement | null;
    if (!busy && msgs.length > 0 && msgs[msgs.length - 1].who === 'bot' && last) el.scrollTo({ top: el.scrollTop + last.getBoundingClientRect().top - el.getBoundingClientRect().top - 14 });
    else el.scrollTo({ top: el.scrollHeight });
  }, [msgs, busy]);

  const close = () => { setOpen(false); btn.current?.focus(); };
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = q.trim(); if (!text || busy) return;
    setMsgs(m => [...m, { who: 'me', text }]); setQ(''); setBusy(true);
    let reply: string = t.sagiErrDown;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: sessionId(), message: text, lang }),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; reply?: string; error?: string };
      if (res.ok && out.ok && out.reply) reply = out.reply;
      else if (out.error === 'rate_limit') reply = t.sagiErrBusy;
    } catch { /* ağ hatası → sagiErrDown */ }
    setMsgs(m => [...m, { who: 'bot', text: reply }]); setBusy(false);
    input.current?.focus();
  };

  return (
    <div className="sagi" data-ctrl="">
      <section className="sagi-panel" id="sagiPanel" hidden={!open} aria-label={t.sagiLabel}
        onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } }}>
        <header>
          <span className="av" aria-hidden="true">♐&#xFE0E;</span>
          <div><b>Sagi <span className="ai">AI</span></b><small>{t.sagiSub}</small></div>
          <button type="button" aria-label={t.sagiClose} onClick={close}>✕</button>
        </header>
        <div className="sagi-log" ref={log} aria-live="polite">
          <div className="m bot">{t.sagiHello}</div>
          {msgs.map((m, i) => <div key={i} className={'m ' + m.who}>{m.text}</div>)}
          {busy && <div className="m bot typing">{t.sagiTyping}</div>}
        </div>
        <p className="sagi-note">{t.sagiNote}</p>
        <form className="sagi-form" onSubmit={send}>
          <input id="sagiIn" ref={input} autoComplete="off" aria-label={t.sagiPh} placeholder={t.sagiPh}
            value={q} onChange={e => setQ(e.target.value)} maxLength={500} />
          <button type="submit" disabled={busy} aria-disabled={busy}>{t.sagiSend}</button>
        </form>
      </section>
      <button ref={btn} type="button" className="sagi-btn" aria-expanded={open} aria-controls="sagiPanel"
        aria-label={t.sagiOpen} onClick={() => setOpen(o => !o)}>
        <span className="av" aria-hidden="true">♐&#xFE0E;</span>
        <span className="tx"><span className="nm">Sagi <span className="ai">AI</span></span><small>{t.sagiTag}</small></span>
      </button>
    </div>
  );
}
