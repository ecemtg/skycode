import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { CATEGORIES, type Category } from '@/lib/consult';
import { PAGES } from '@/lib/ui';
import { cardText, catalogList, FILTER } from '@/catalog';
import { useLang } from '@/lang';
import { colors, fonts } from '@/theme';
import { Chip, H1, P, s, Screen, Tag } from '@/ui';

// Katalog: 4 danışmanlık kartı + kategori filtresi (sitedeki Danışmanlıklar sayfası)
export default function Catalog() {
  const { lang } = useLang();
  const [cat, setCat] = useState<Category | 'all'>('all');
  const list = catalogList(cat);
  const chips: [Category | 'all', string][] = [['all', FILTER[lang].all], ...(Object.keys(CATEGORIES) as Category[]).map((c) => [c, CATEGORIES[c][lang]] as [Category, string])];

  return (
    <Screen>
      <H1>{PAGES.consult[lang].title}</H1>
      <P>{PAGES.consult[lang].desc}</P>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {chips.map(([c, label]) => <Chip key={c} label={label} selected={cat === c} onPress={() => setCat(c)} />)}
      </View>
      <Tag style={{ color: colors.muted }}>{FILTER[lang].count.replace('{n}', String(list.length))}</Tag>

      {list.map((k) => {
        const c = cardText(k, lang);
        return (
          <Link key={k} href={{ pathname: '/consult/[key]', params: { key: k } }} asChild>
            <Pressable style={({ pressed }) => [s.card, pressed && { borderColor: colors.gold }]} accessibilityRole="link">
              <Tag>{c.tag}</Tag>
              <Text style={{ fontFamily: fonts.title, fontSize: 26, color: colors.text }}>{c.title}</Text>
              <P style={{ fontSize: 15 }}>{c.desc}</P>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                <Text style={{ fontFamily: fonts.bodyMedium, fontSize: 17, color: colors.gold }}>{c.price}</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.amethyst }}>{c.go}</Text>
              </View>
            </Pressable>
          </Link>
        );
      })}

      <Link href="/contact" asChild>
        <Pressable style={{ paddingVertical: 12 }} accessibilityRole="link">
          <Text style={{ fontFamily: fonts.body, fontSize: 16, color: colors.amethyst, textAlign: 'center' }}>{PAGES.contact[lang].title} →</Text>
        </Pressable>
      </Link>
    </Screen>
  );
}
