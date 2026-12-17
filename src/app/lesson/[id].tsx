/**
 * Figma: 5 Lesson page (13:407). Lesson text and sources live in src/data/lessons.ts.
 * "Save" and "Mark as done" only change the sample progress in memory (no accounts yet).
 */
import { router, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackLink } from '@/components/ui/BackLink';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Bullet } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tag } from '@/components/ui/Tag';
import { FACTS_CHECKED_ON, getLesson, lessons, NOT_ADVICE } from '@/data/lessons';
import { useSampleProgress } from '@/state/sample-progress';
import { colors, radius, type } from '@/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(Number(id));
  const p = useSampleProgress();

  if (!lesson) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <BackLink label="Learn path" onPress={() => router.replace('/learn')} />
          <Text style={[type.h1, { color: colors.navy }]}>Lesson not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const done = p.doneIds.includes(lesson.id);
  const saved = p.savedIds.includes(lesson.id);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <BackLink
            label="Learn path"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/learn'))}
          />
          <Text style={[type.label, { color: colors.mutedText }]}>
            {lesson.id} of {lessons.length}
          </Text>
        </View>
        <ProgressBar value={lesson.id / lessons.length} />
        <Tag label={`Lesson ${lesson.id} · ${lesson.minutes} min read`} tone="outline" />
        <Text style={[type.h1, { color: colors.navy }]}>{lesson.headline ?? lesson.title}</Text>

        {lesson.sections.map((s, i) => {
          if (s.kind === 'paragraph') {
            return (
              <Text key={i} style={[type.body, { color: colors.navy }]}>
                {s.text}
              </Text>
            );
          }
          if (s.kind === 'list') {
            return (
              <Card key={i} style={{ gap: 10 }}>
                <Text style={[type.h3, { color: colors.navy }]}>{s.title}</Text>
                {s.items.map((item) => (
                  <View key={item} style={styles.bulletRow}>
                    <Bullet />
                    <Text style={[type.body, { color: colors.navy, flex: 1 }]}>{item}</Text>
                  </View>
                ))}
              </Card>
            );
          }
          return (
            <View key={i} style={styles.tip}>
              <Text style={[type.label, { color: colors.navy }]}>{s.title}</Text>
              <Text style={[type.bodySmall, { color: colors.navy }]}>{s.text}</Text>
            </View>
          );
        })}

        <View style={styles.sources}>
          <Text style={[type.label, { color: colors.navy }]}>Sources</Text>
          {lesson.sources.map((source) => (
            <Pressable
              key={source.url}
              accessibilityRole="link"
              accessibilityHint="Opens in your browser"
              onPress={() => Linking.openURL(source.url)}
              hitSlop={4}
              style={styles.sourceRow}>
              <Text style={[type.bodySmall, styles.sourceText]}>{source.title}</Text>
            </Pressable>
          ))}
          <Text style={[type.caption, { color: colors.mutedText }]}>
            Facts checked on {FACTS_CHECKED_ON}.
          </Text>
        </View>

        <Text style={[type.caption, { color: colors.mutedText }]}>{NOT_ADVICE}</Text>

        <View style={{ flex: 1 }} />
        <View style={styles.actions}>
          <Button
            label={saved ? 'Saved' : 'Save'}
            variant="secondary"
            onPress={() => p.toggleSaved(lesson.id)}
            style={{ flex: 1 }}
          />
          <Button
            label={done ? 'Done' : 'Mark as done'}
            disabled={done}
            onPress={() => {
              p.markDone(lesson.id);
              router.canGoBack() ? router.back() : router.replace('/learn');
            }}
            style={{ flex: 1 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, gap: 10, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  tip: { backgroundColor: colors.yellow, borderRadius: radius.card, padding: 16, gap: 4 },
  actions: { flexDirection: 'row', gap: 12 },
  sources: { gap: 6, marginTop: 4 },
  sourceRow: { minHeight: 32, justifyContent: 'center' },
  sourceText: { color: colors.navy, textDecorationLine: 'underline' },
});
