/** Figma: 1 Welcome (11:173) */
import { Redirect, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { CheckDone, HeroIcon } from '@/components/ui/icons';
import { useAuth } from '@/state/auth';
import { colors, fonts, radius, type } from '@/theme';

const points = [
  'See the real costs before you buy',
  'Know each step, from mortgage to moving in',
  'Learn at your own pace, in your language',
];

export default function WelcomeScreen() {
  const { session } = useAuth();
  // Already logged in: skip the welcome screen.
  if (session) return <Redirect href="/home" />;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          {/* Figma: Logo / dark pill */}
          <View style={styles.logo} accessibilityRole="header" accessibilityLabel="Homlume">
            <Text style={styles.wordmark}>Homlume</Text>
            <View style={styles.lightDot} />
          </View>
          {/* Only English in v1; other languages come later. */}
          <View style={styles.language} accessibilityLabel="Language: English">
            <Text style={styles.languageText}>{'EN · English  ▾'}</Text>
          </View>
        </View>

        <View style={styles.spacer} />

        <HeroIcon width={200} />
        <Text style={styles.title}>Owning a home in Canada, made clear.</Text>
        <Text style={styles.body}>
          Learn what buying and owning a home in Canada really involves: the real costs, mortgages,
          taxes, insurance and upkeep. Step by step, in plain language.
        </Text>

        <View style={styles.points}>
          {points.map((p) => (
            <View key={p} style={styles.point}>
              <CheckDone height={22} />
              <Text style={[styles.body, styles.pointText]}>{p}</Text>
            </View>
          ))}
        </View>

        <Button label="Get started" onPress={() => router.push('/sign-up')} />
        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/log-in')}
          style={styles.loginLink}>
          <Text style={styles.login}>I already have an account</Text>
        </Pressable>
        <Text style={styles.disclaimer}>Education only. Not financial, legal or tax advice.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.navy },
  content: { flexGrow: 1, gap: 18, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logo: { flexDirection: 'row', alignItems: 'flex-start' },
  wordmark: {
    fontFamily: fonts.heading,
    fontSize: 32.6,
    lineHeight: 44.5,
    letterSpacing: -0.33,
    color: colors.yellow,
  },
  lightDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.white,
    marginTop: 8,
    marginLeft: 3,
  },
  language: {
    borderWidth: 1,
    borderColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  languageText: { ...type.label, color: colors.background },
  spacer: { flex: 1, minHeight: 8 },
  title: { ...type.display, color: colors.white },
  body: { ...type.body, color: colors.white },
  points: { gap: 10 },
  point: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  pointText: { flex: 1 },
  loginLink: { minHeight: 44, justifyContent: 'center', marginTop: -8 },
  login: { ...type.button, color: colors.white, textAlign: 'center' },
  disclaimer: { ...type.caption, color: colors.white, textAlign: 'center', marginTop: -8 },
});
