import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { CONSULTS, FORM, formatPrice, type ConsultKey } from '@/lib/consult';
import { useLang } from '@/lang';
import { colors, fonts } from '@/theme';
import { Button, H1, P, Screen, Tag } from '@/ui';
import { cardText } from '@/catalog';

// Danışmanlık detayı: "… nedir?" başlığı, açıklama, fiyat ve "Danışmanlık Al"
export default function ConsultDetail() {
  const { lang } = useLang();
  const { key } = useLocalSearchParams<{ key: ConsultKey }>();
  const c = CONSULTS[key];
  if (!c) return null;
  const t = c.text[lang];

  return (
    <Screen>
      <Tag>{cardText(key, lang).tag}</Tag>
      <H1>{t.title}</H1>
      {t.paras.map((p, i) => <P key={i}>{p}</P>)}
      <Text style={{ fontFamily: fonts.bodyMedium, fontSize: 20, color: colors.gold, marginVertical: 6 }}>{formatPrice(c.price, lang)}</Text>
      <Button label={FORM[lang].cta} onPress={() => router.push({ pathname: '/order/[key]', params: { key } })} />
    </Screen>
  );
}
