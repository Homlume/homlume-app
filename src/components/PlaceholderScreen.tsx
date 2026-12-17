import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Wordmark } from '@/components/Wordmark';
import { colors, fonts, radius, spacing } from '@/theme';

type Props = {
  icon: ComponentProps<typeof Ionicons>['name'];
  title: string;
  intro: string;
  /** What this tab will hold once it is built. */
  comingSoon: string[];
};

/**
 * A simple branded screen used while each tab is still being built.
 * Each tab file passes its own title and list of what is coming.
 */
export function PlaceholderScreen({ icon, title, intro, comingSoon }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Wordmark size={22} />

        <View style={styles.hero}>
          <View style={styles.badge}>
            <Ionicons name={icon} size={28} color={colors.navy} />
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.intro}>{intro}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Coming soon</Text>
          {comingSoon.map((item) => (
            <View key={item} style={styles.row}>
              <View style={styles.bullet} />
              <Text style={styles.rowText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  hero: { gap: spacing.sm, marginTop: spacing.md },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  title: { fontFamily: fonts.heading, fontSize: 30, color: colors.navy },
  intro: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.mutedText },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.md,
  },
  cardLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.mutedText,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 28 },
  bullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.navy },
  rowText: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.navy },
});
