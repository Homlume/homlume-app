/**
 * Figma: 4 Learn path (13:283). Uses SAMPLE progress.
 * No strikethrough on finished topics (Freida's decision, 13 Dec 2026).
 */
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StepStatus, type StepState } from '@/components/ui/StepStatus';
import { Tag } from '@/components/ui/Tag';
import { lessons, PATH_TITLE } from '@/data/lessons';
import { useSampleProgress } from '@/state/sample-progress';
import { colors, fonts, radius, type } from '@/theme';

export default function LearnScreen() {
  const p = useSampleProgress();
  const totalMinutes = lessons.reduce((s, l) => s + l.minutes, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={{ gap: 6 }}>
          <Text style={[type.h1, { color: colors.navy }]}>{PATH_TITLE}</Text>
          <Text style={[type.body, { color: colors.mutedText }]}>
            {lessons.length} short topics · about {totalMinutes} minutes in total
          </Text>
        </View>

        <View style={{ gap: 8 }}>
          <View style={styles.between}>
            <Text style={[type.label, { color: colors.navy }]}>
              {p.doneCount} of {p.total} done
            </Text>
            <Tag label="Sample data" />
          </View>
          <ProgressBar value={p.doneCount / p.total} />
        </View>

        <Card style={styles.list}>
          {lessons.map((l) => {
            const state: StepState = p.doneIds.includes(l.id)
              ? 'done'
              : p.current?.id === l.id
                ? 'current'
                : 'upcoming';
            const meta =
              state === 'done'
                ? `Done · ${l.minutes} min`
                : state === 'current'
                  ? `In progress · ${l.minutes} min`
                  : `${l.minutes} min`;
            return (
              <Pressable
                key={l.id}
                accessibilityRole="button"
                accessibilityLabel={`${l.id}. ${l.title}. ${meta}`}
                onPress={() => router.push(`/lesson/${l.id}`)}
                style={({ pressed }) => [
                  styles.row,
                  state === 'current' && styles.rowCurrent,
                  pressed && { opacity: 0.7 },
                ]}>
                <StepStatus state={state} number={l.id} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Text
                    style={[
                      styles.title,
                      { color: state === 'done' ? colors.mutedText : colors.navy },
                    ]}>
                    {l.title}
                  </Text>
                  <Text style={[type.caption, { color: colors.mutedText }]}>{meta}</Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
            );
          })}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  list: { paddingHorizontal: 6, paddingVertical: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 52,
    paddingHorizontal: 8,
    paddingVertical: 10,
    borderRadius: radius.input,
  },
  rowCurrent: { backgroundColor: colors.yellow },
  title: { fontFamily: fonts.bodyBold, fontSize: 15, lineHeight: 20 },
  chevron: { fontFamily: fonts.heading, fontSize: 20, lineHeight: 26, color: colors.mutedText },
});
