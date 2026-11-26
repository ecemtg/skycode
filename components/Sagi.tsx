'use client';
import { useEffect, useRef, useState } from 'react';
import { I18N } from '@/lib/content';
import type { Lang } from '@/lib/routes';

// Sagi: her sayfada sağ altta sabit yapay zekâ asistanı. Şimdilik arayüz; n8n RAG sohbetine sonra bağlanacak.
export default function Sagi({ lang }: { lang: Lang }) {
  const t = I18N[lang];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ who: 'bot' | 'me'; text: string }[]>([]);
  const [q, setQ] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => { setMsgs([]); }, [lang]);
  useEffect(() => {
    if (open) { if (!msgs.length) setMsgs([{ who: 'bot', text: t.sagiHello }]); input.current?.focus(); }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [msgs]);

  const close = () => { setOpen(false); btn.current?.focus(); };
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = q.trim(); if (!text) return;
    setMsgs(m => [...m, { who: 'me', text }]); setQ('');
    setTimeout(() => setMsgs(m => [...m, { who: 'bot', text: t.sagiWait }]), 500);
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
          {msgs.map((m, i) => <div key={i} className={'m ' + m.who}>{m.text}</div>)}
        </div>
        <p className="sagi-note">{t.sagiNote}</p>
        <form className="sagi-form" onSubmit={send}>
          <input id="sagiIn" ref={input} autoComplete="off" aria-label={t.sagiPh} placeholder={t.sagiPh}
            value={q} onChange={e => setQ(e.target.value)} />
          <button type="submit">{t.sagiSend}</button>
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
