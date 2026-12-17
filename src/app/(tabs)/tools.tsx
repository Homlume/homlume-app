/**
 * Tools tab: the cost calculator and the home buying checklist.
 * No Figma frame for these (new in v1); built from the same parts as Learn and Home.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tag } from '@/components/ui/Tag';
import { checklistCount } from '@/data/checklist';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius, type } from '@/theme';

export default function ToolsScreen() {
  const p = useProgress();
  const ticked = p.checkedIds.length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={{ gap: 6 }}>
          <Text style={[type.h1, { color: colors.navy }]}>Tools</Text>
          <Text style={[type.body, { color: colors.mutedText }]}>
            Simple tools to help you plan, so there are no surprises.
          </Text>
        </View>

        <ToolCard
          icon="calculator-outline"
          title="Cost calculator"
          text="See your down payment, mortgage insurance, monthly costs and cash for closing day."
          href="/tools/calculator"
        />

        <ToolCard
          icon="cash-outline"
          title="Mortgage calculator"
          text="Your payment, how often you pay, total interest, and what you still owe each year."
          href="/tools/mortgage"
        />

        <ToolCard
          icon="checkbox-outline"
          title="Home buying checklist"
          text="Every step from getting ready to moving in, in order."
          href="/tools/checklist">
          <View style={{ gap: 6, marginTop: 4 }}>
            <View style={styles.between}>
              <Text style={[type.caption, { color: colors.mutedText }]}>
                {ticked} of {checklistCount} done
              </Text>
              {p.isDemo && <Tag label="Sample data" />}
            </View>
            <ProgressBar value={ticked / checklistCount} />
          </View>
        </ToolCard>
      </ScrollView>
    </SafeAreaView>
  );
}

function ToolCard({
  icon,
  title,
  text,
  href,
  children,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  title: string;
  text: string;
  href: Href;
  children?: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${text}`}
      onPress={() => router.push(href)}
      style={({ pressed }) => pressed && { opacity: 0.7 }}>
      <Card style={styles.card}>
        <View style={styles.row}>
          <View style={styles.badge}>
            <Ionicons name={icon} size={26} color={colors.navy} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={[type.h3, { color: colors.navy }]}>{title}</Text>
            <Text style={[type.bodySmall, { color: colors.mutedText }]}>{text}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
        {children}
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  card: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  badge: {
    width: 52,
    height: 52,
    borderRadius: radius.input,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevron: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 26, color: colors.mutedText },
});
