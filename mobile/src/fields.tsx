import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Keyboard, Linking, Platform, Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { ROUTES, type Lang } from '@/lib/routes';
import { API_URL } from '@/api';
import { dateFromYmd, hm, pickerCommit, ymd } from '@/payload';
import { colors, fonts } from '@/theme';

// Form alanları. Değerler metin olarak tutulur (tarih YYYY-AA-GG, saat SS:DD) — sunucuya da öyle gider.

type Base = { label: string; error?: string };

function Wrap({ label, error, children }: Base & { children: React.ReactNode }) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={f.label}>{label}</Text>
      {children}
      {!!error && <Text style={f.error}>{error}</Text>}
    </View>
  );
}

export function TextField({ label, error, ...input }: Base & TextInputProps) {
  return (
    <Wrap label={label} error={error}>
      <TextInput placeholderTextColor={colors.muted} returnKeyType={input.multiline ? 'default' : 'done'} submitBehavior={input.multiline ? 'newline' : 'blurAndSubmit'} {...input} style={[f.input, input.multiline && { minHeight: 120, textAlignVertical: 'top' }, !!error && f.inputErr]} />
    </Wrap>
  );
}

const fromHm = (s: string) => { const [h, m] = s.split(':').map(Number); const d = new Date(); d.setHours(h, m, 0, 0); return d; };

// Tarih / saat: alana dokununca telefonun kendi seçicisi açılır (iOS'ta alanın altında, Android'de pencere olarak)
function PickerField({ label, error, value, onChange, mode, lang, placeholder }: Base & { value: string; onChange: (v: string) => void; mode: 'date' | 'time'; lang: Lang; placeholder: string }) {
  const [open, setOpen] = useState(false);
  const current = value ? (mode === 'date' ? dateFromYmd(value) : fromHm(value)) : mode === 'date' ? new Date(1990, 0, 1, 12) : fromHm('12:00');
  const set = (d: Date) => onChange(mode === 'date' ? ymd(d) : hm(d));
  const shown = !value ? placeholder : mode === 'date' ? dateFromYmd(value).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : value;

  return (
    <Wrap label={label} error={error}>
      <Pressable onPress={() => { Keyboard.dismiss(); setOpen((o) => !o); }} accessibilityRole="button" style={[f.input, !!error && f.inputErr]}>
        <Text style={{ fontFamily: fonts.body, fontSize: 16, color: value ? colors.text : colors.muted }}>{shown}</Text>
      </Pressable>
      {open && (
        <View style={Platform.OS === 'ios' ? f.iosBox : undefined}>
          <DateTimePicker
            value={current}
            mode={mode}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            locale={lang === 'tr' ? 'tr-TR' : 'en-GB'}
            is24Hour
            themeVariant="dark"
            textColor={colors.text}
            minimumDate={mode === 'date' ? new Date(1900, 0, 1, 12) : undefined}
            maximumDate={mode === 'date' ? new Date() : undefined}
            onValueChange={(_, d) => { set(d); if (Platform.OS !== 'ios') setOpen(false); }}
            onDismiss={() => setOpen(false)}
          />
          {Platform.OS === 'ios' && (
            <Pressable onPress={() => { const v = pickerCommit('done', value, mode === 'date' ? ymd(current) : hm(current)); if (v !== value) onChange(v); setOpen(false); }} style={{ alignSelf: 'flex-end', padding: 10 }} accessibilityRole="button">
              <Text style={{ fontFamily: fonts.bodyMedium, color: colors.gold, fontSize: 16 }}>{lang === 'tr' ? 'Tamam' : 'Done'}</Text>
            </Pressable>
          )}
        </View>
      )}
    </Wrap>
  );
}

export const DateField = (p: Omit<Parameters<typeof PickerField>[0], 'mode'>) => <PickerField {...p} mode="date" />;
export const TimeField = (p: Omit<Parameters<typeof PickerField>[0], 'mode'>) => <PickerField {...p} mode="time" />;

// Seçim listesi: seçenekler çip olarak (az seçenek olduğu için açılır liste gerekmez)
export function SelectField({ label, error, value, onChange, options }: Base & { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <Wrap label={label} error={error}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {options.map((o) => (
          <Pressable key={o.value} onPress={() => { Keyboard.dismiss(); onChange(o.value); }} accessibilityRole="radio" accessibilityState={{ selected: value === o.value }}
            style={[f.opt, value === o.value && { borderColor: colors.gold }, !!error && !value && f.inputErr]}>
            <Text style={{ fontFamily: fonts.body, fontSize: 15, color: value === o.value ? colors.gold : colors.text }}>{o.label}</Text>
          </Pressable>
        ))}
      </View>
    </Wrap>
  );
}

// KVKK onayı: kutu + aydınlatma metnine bağlantı (sitedeki sayfa tarayıcıda açılır)
export function ConsentField({ value, onChange, error, lang, text }: { value: boolean; onChange: (v: boolean) => void; error?: string; lang: Lang; text: { consentA: string; consentLink: string; consentB: string } }) {
  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
        <Pressable onPress={() => { Keyboard.dismiss(); onChange(!value); }} accessibilityRole="checkbox" accessibilityState={{ checked: value }} hitSlop={8}
          style={[f.box, value && { backgroundColor: colors.gold, borderColor: colors.gold }, !!error && f.inputErr]}>
          {value && <Text style={{ color: colors.bg, fontSize: 14, lineHeight: 16 }}>✓</Text>}
        </Pressable>
        <Text style={{ flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.muted }}>
          {text.consentA}
          <Text style={{ color: colors.amethyst, textDecorationLine: 'underline' }} onPress={() => Linking.openURL(API_URL + ROUTES.kvkk[lang])}>{text.consentLink}</Text>
          {text.consentB}
        </Text>
      </View>
      {!!error && <Text style={f.error}>{error}</Text>}
    </View>
  );
}

const f = StyleSheet.create({
  label: { fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1, color: colors.muted, textTransform: 'uppercase' },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 13, fontFamily: fonts.body, fontSize: 16, color: colors.text },
  inputErr: { borderColor: colors.error },
  error: { fontFamily: fonts.body, fontSize: 14, color: colors.error },
  opt: { borderWidth: 1, borderColor: colors.line, borderRadius: 999, paddingVertical: 9, paddingHorizontal: 14, backgroundColor: colors.surface },
  box: { width: 24, height: 24, borderRadius: 6, borderWidth: 1.5, borderColor: colors.muted, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  iosBox: { backgroundColor: colors.surface, borderRadius: 10 },
});
