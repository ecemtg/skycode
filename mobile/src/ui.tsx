import type { ReactNode } from 'react';
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, type TextProps } from 'react-native';
import { colors, fonts } from '@/theme';

// Ortak görünüm parçaları: kaydırılabilir ekran (klavye alanları örtmesin), başlıklar, düğmeler.

export function Screen({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
      <ScrollView contentContainerStyle={s.screen} keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}>{children}</ScrollView>
    </KeyboardAvoidingView>
  );
}

export const H1 = (p: TextProps) => <Text {...p} style={[s.h1, p.style]} />;
export const H2 = (p: TextProps) => <Text {...p} style={[s.h2, p.style]} />;
export const P = (p: TextProps) => <Text {...p} style={[s.p, p.style]} />;
export const Tag = (p: TextProps) => <Text {...p} style={[s.tag, p.style]} />;

export function Button({ label, onPress, busy, kind = 'gold' }: { label: string; onPress: () => void; busy?: boolean; kind?: 'gold' | 'line' }) {
  return (
    <Pressable
      onPress={() => { Keyboard.dismiss(); onPress(); }}
      disabled={busy}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!busy, busy: !!busy }}
      style={({ pressed }) => [s.btn, kind === 'line' && s.btnLine, (pressed || busy) && { opacity: 0.6 }]}
    >
      {busy && <ActivityIndicator color={kind === 'gold' ? colors.bg : colors.gold} style={{ marginRight: 8 }} />}
      <Text style={[s.btnText, kind === 'line' && { color: colors.gold }]}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected }} style={[s.chip, selected && s.chipOn]}>
      <Text style={[s.chipText, selected && { color: colors.gold }]}>{label}</Text>
    </Pressable>
  );
}

export const s = StyleSheet.create({
  screen: { padding: 20, paddingBottom: 48, gap: 14 },
  h1: { fontFamily: fonts.title, fontSize: 34, color: colors.text, lineHeight: 40 },
  h2: { fontFamily: fonts.title, fontSize: 24, color: colors.text, marginTop: 8 },
  p: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.muted },
  tag: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: colors.amethyst },
  card: { backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.line, padding: 18, gap: 8 },
  btn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', backgroundColor: colors.gold, borderRadius: 999, paddingVertical: 14, paddingHorizontal: 22 },
  btnLine: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.gold },
  btnText: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.bg },
  chip: { borderWidth: 1, borderColor: colors.line, borderRadius: 999, paddingVertical: 7, paddingHorizontal: 14 },
  chipOn: { borderColor: colors.gold },
  chipText: { fontFamily: fonts.body, fontSize: 14, color: colors.muted },
});
