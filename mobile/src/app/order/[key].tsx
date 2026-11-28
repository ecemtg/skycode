import { router, useLocalSearchParams } from 'expo-router';
import { Fragment, useRef, useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { CONSULTS, FORM, RELATIONS, waLink, type ConsultKey, type InfoField } from '@/lib/consult';
import type { SendError } from '@/lib/send';
import { submitOrder } from '@/api';
import { cardText } from '@/catalog';
import { ConsentField, DateField, SelectField, TextField, TimeField } from '@/fields';
import { useLang } from '@/lang';
import { orderErrors, orderPayload, type OrderValues } from '@/payload';
import { colors, fonts } from '@/theme';
import { Button, H1, H2, P, Screen, Tag } from '@/ui';

// Form 1: danışmanlık talebi. Alanlar danışmanlık türüne göre (sitedeki pop-up formla aynı).
export default function OrderForm() {
  const { lang } = useLang();
  const { key } = useLocalSearchParams<{ key: ConsultKey }>();
  const c = CONSULTS[key];
  const t = FORM[lang];
  const [v, setV] = useState<OrderValues>({ consent: false });
  const [errs, setErrs] = useState<string[]>([]);
  const [fail, setFail] = useState<SendError | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const sending = useRef(false); // çift dokunuşta ikinci talep gitmesin

  if (!c) return null;
  const set = (k: keyof OrderValues) => (x: string | boolean) => { setV((o) => ({ ...o, [k]: x })); setErrs((e) => e.filter((n) => n !== k)); };
  const err = (k: string) => (errs.includes(k) ? (t.err as Record<string, string>)[k] : undefined);

  async function send() {
    if (sending.current) return;
    const e = orderErrors(key, v);
    setErrs(e); setFail(null);
    if (e.length) return;
    sending.current = true; setBusy(true);
    const r = await submitOrder(orderPayload(key, v, lang));
    sending.current = false; setBusy(false);
    if (r.ok) setDone(true);
    else { setFail(r.error); setErrs(r.fields); }
  }

  if (done) {
    return (
      <Screen>
        <H1>{t.doneTitle}</H1>
        <P>{t.doneText.replace('{name}', (v.name ?? '').trim().split(/\s+/)[0])}</P>
        <Button label={lang === 'tr' ? 'Danışmanlıklara dön' : 'Back to consultations'} kind="line" onPress={() => router.dismissTo('/')} />
      </Screen>
    );
  }

  const field = (f: InfoField) => {
    const common = { label: (t as Record<string, unknown>)[f === 'p2BirthDate' ? 'birthDate' : f === 'p2BirthTime' ? 'birthTime' : f === 'p2BirthPlace' ? 'birthPlace' : f] as string, error: err(f) };
    const val = v[f] ?? '';
    if (f === 'birthDate' || f === 'p2BirthDate') return <DateField {...common} value={val} onChange={set(f)} lang={lang} placeholder={lang === 'tr' ? 'Tarih seç' : 'Choose a date'} />;
    if (f === 'birthTime' || f === 'p2BirthTime') return <TimeField {...common} value={val} onChange={set(f)} lang={lang} placeholder="--:--" />;
    if (f === 'relation') return <SelectField {...common} value={val} onChange={set(f)} options={RELATIONS.map((r, i) => ({ value: r, label: t.relations[i] }))} />;
    if (f === 'question') return <TextField {...common} value={val} onChangeText={set(f)} placeholder={t.questionPh} multiline maxLength={1000} />;
    const place = f === 'birthPlace' || f === 'p2BirthPlace' || f === 'livePlace' || f === 'askPlace';
    return <TextField {...common} value={val} onChangeText={set(f)} placeholder={place ? t.birthPlacePh : undefined} autoCapitalize="words" autoComplete={f === 'name' ? 'name' : 'off'} maxLength={120} />;
  };

  return (
    <Screen>
      <Tag>{cardText(key, lang).tag}</Tag>
      <H1>{cardText(key, lang).title}</H1>

      {key === 'synastry' && <H2>{t.you}</H2>}
      {c.fields.filter((f) => !f.startsWith('p2') && f !== 'relation').map((f) => <Fragment key={f}>{field(f)}</Fragment>)}
      {key === 'synastry' && <H2>{t.other}</H2>}
      {c.fields.filter((f) => f.startsWith('p2') || f === 'relation').map((f) => <Fragment key={f}>{field(f)}</Fragment>)}
      {key === 'horary' && <P style={{ fontSize: 14 }}>{t.askNote}</P>}

      <View style={{ height: 1, backgroundColor: colors.line, marginVertical: 6 }} />
      <P style={{ fontSize: 14 }}>{t.contactNote}</P>
      <TextField label={t.email} value={v.email ?? ''} onChangeText={set('email')} error={err('email')} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <TextField label={t.phone} value={v.phone ?? ''} onChangeText={set('phone')} error={err('phone')} keyboardType="phone-pad" autoComplete="tel" placeholder={t.phonePh} />
      <ConsentField value={v.consent} onChange={set('consent')} error={err('consent')} lang={lang} text={t} />

      {fail && <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 22, color: colors.error }}>{t.fail[fail]}</Text>}
      <Button label={busy ? t.sending : t.send} busy={busy} onPress={send} />

      <P style={{ fontSize: 14, textAlign: 'center', marginTop: 6 }}>{t.or}</P>
      <Button label={t.waBtn} kind="line" onPress={() => Linking.openURL(waLink(c.text[lang].wa))} />
    </Screen>
  );
}
