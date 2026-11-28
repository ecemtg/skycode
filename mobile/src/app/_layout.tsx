import { CormorantGaramond_500Medium } from '@expo-google-fonts/cormorant-garamond/500Medium';
import { IBMPlexMono_400Regular } from '@expo-google-fonts/ibm-plex-mono/400Regular';
import { Jost_400Regular } from '@expo-google-fonts/jost/400Regular';
import { Jost_500Medium } from '@expo-google-fonts/jost/500Medium';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import { LangProvider, useLang } from '@/lang';
import { colors, fonts } from '@/theme';

SplashScreen.preventAutoHideAsync();

// Sağ üstteki TR | EN düğmesi
function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {(['tr', 'en'] as const).map((l, i) => (
        <View key={l} style={{ flexDirection: 'row', alignItems: 'center' }}>
          {i > 0 && <Text style={{ color: colors.muted, fontFamily: fonts.mono, marginHorizontal: 6 }}>|</Text>}
          <Pressable onPress={() => setLang(l)} hitSlop={10} accessibilityRole="button" accessibilityState={{ selected: lang === l }}>
            <Text style={{ fontFamily: fonts.mono, fontSize: 13, color: lang === l ? colors.gold : colors.muted }}>{l.toUpperCase()}</Text>
          </Pressable>
        </View>
      ))}
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ CormorantGaramond_500Medium, Jost_400Regular, Jost_500Medium, IBMPlexMono_400Regular });
  useEffect(() => { if (loaded || error) SplashScreen.hideAsync(); }, [loaded, error]);
  if (!loaded && !error) return null;

  return (
    <LangProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.amethyst,
          headerShadowVisible: false,
          headerTitleAlign: 'center',
          headerTitle: () => <Text style={{ fontFamily: fonts.title, fontSize: 24, letterSpacing: 4, color: colors.gold }}>SKYCODE</Text>,
          headerRight: () => <LangSwitch />,
          headerBackButtonDisplayMode: 'minimal',
          contentStyle: { backgroundColor: colors.bg },
        }}
      />
    </LangProvider>
  );
}
