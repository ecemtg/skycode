import { useRef, useState } from 'react';
import { Linking, Text } from 'react-native';
import { CONSULTS, waLink } from '@/lib/consult';
import type { SendError } from '@/lib/send';
import { PAGES } from '@/lib/ui';
import { submitContact } from '@/api';
import { cardText, ORDER } from '@/catalog';
import { CONTACT } from '@/contactText';
import { ConsentField, SelectField, TextField } from '@/fields';
import { useLang } from '@/lang';
import { contactErrors, contactPayload, type ContactValues } from '@/payload';
import { colors, fonts } from '@/theme';
import { Button, H1, P, Screen } from '@/ui';

// Form 2: İletişim. Konu = "Genel soru" ya da bir danışmanlık (paket kimliği n8n'e gider).
const EMPTY: ContactValues = { name: '', email: '', topic: '', message: '', consent: false };

export default function Contact() {
  const { lang } = useLang();
  const t = CONTACT[lang];
  const [v, setV] = useState<ContactValues>(EMPTY);
  const [errs, setErrs] = useState<string[]>([]);
  const [fail, setFail] = useState<SendError | null>(null);
  const [busy, setBusy] = useState(false);
  const [doneName, setDoneName] = useState<string | null>(null);
  const sending = useRef(false); // çift dokunuşta ikinci mesaj gitmesin

  const set = (k: keyof ContactValues) => (x: string | boolean) => { setV((o) => ({ ...o, [k]: x })); setErrs((e) => e.filter((n) => n !== k)); };
  const err = (k: string) => (errs.includes(k) ? (t.err as Record<string, string>)[k] : undefined);

  async function send() {
    if (sending.current) return;
    const e = contactErrors(v);
    setErrs(e); setFail(null);
    if (e.length) return;
    sending.current = true; setBusy(true);
    const r = await submitContact(contactPayload(v, lang));
    sending.current = false; setBusy(false);
    if (r.ok) { setDoneName(v.name.trim().split(/\s+/)[0]); setV(EMPTY); }
    else { setFail(r.error); setErrs(r.fields.map((f) => (f === 'productId' ? 'topic' : f))); }
  }

  if (doneName !== null) {
    return (
      <Screen>
        <H1>{t.doneTitle}</H1>
        <P>{t.doneText.replace('{name}', doneName)}</P>
        <Button label={t.again} kind="line" onPress={() => setDoneName(null)} />
      </Screen>
    );
  }

  const topics = [{ value: 'general', label: t.general }, ...ORDER.map((k) => ({ value: CONSULTS[k].id, label: cardText(k, lang).title }))];

  return (
    <Screen>
      <H1>{PAGES.contact[lang].title}</H1>
      <P>{t.intro}</P>
      <TextField label={t.name} value={v.name} onChangeText={set('name')} error={err('name')} autoCapitalize="words" autoComplete="name" maxLength={120} />
      <TextField label={t.email} value={v.email} onChangeText={set('email')} error={err('email')} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <SelectField label={t.topic} value={v.topic} onChange={set('topic')} error={err('topic')} options={topics} />
      <TextField label={t.message} value={v.message} onChangeText={set('message')} error={err('message')} placeholder={t.messagePh} multiline maxLength={2000} />
      <ConsentField value={v.consent} onChange={set('consent')} error={err('consent')} lang={lang} text={t} />

      {fail && <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 22, color: colors.error }}>{t.fail[fail]}</Text>}
      <Button label={busy ? t.sending : t.send} busy={busy} onPress={send} />

      <P style={{ fontSize: 14, textAlign: 'center', marginTop: 6 }}>{t.or}</P>
      <Button label={t.waBtn} kind="line" onPress={() => Linking.openURL(waLink(t.wa))} />
    </Screen>
  );
}
