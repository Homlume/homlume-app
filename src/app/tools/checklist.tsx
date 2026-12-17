/**
 * Home buying checklist. Ticks are saved per person (checklist_progress table),
 * or kept in memory in demo mode. Steps and their lesson links: src/data/checklist.ts.
 * No strikethrough on ticked items (same rule as the Learn path).
 */
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackLink } from '@/components/ui/BackLink';
import { Card } from '@/components/ui/Card';
import { CheckNavy } from '@/components/ui/icons';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tag } from '@/components/ui/Tag';
import { checklist, checklistCount } from '@/data/checklist';
import { NOT_ADVICE } from '@/data/lessons';
import { useProgress } from '@/state/progress';
import { colors, type } from '@/theme';

export default function ChecklistScreen() {
  const p = useProgress();
  const ticked = p.checkedIds.length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackLink
          label="Tools"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/tools'))}
        />
        <Text style={[type.h1, { color: colors.navy }]}>Home buying checklist</Text>
        <Text style={[type.body, { color: colors.mutedText }]}>
          Tick each step as you go. Tap “Learn more” to open the lesson about it.
        </Text>

        <View style={{ gap: 8 }}>
          <View style={styles.between}>
            <Text style={[type.label, { color: colors.navy }]}>
              {ticked} of {checklistCount} done
            </Text>
            {p.isDemo && <Tag label="Sample data" />}
          </View>
          <ProgressBar value={ticked / checklistCount} />
        </View>

        {checklist.map((stage, si) => {
          const done = stage.items.filter((i) => p.checkedIds.includes(i.id)).length;
          return (
            <Card key={stage.title} style={{ gap: 4 }}>
              <View style={[styles.between, { marginBottom: 4 }]}>
                <Text style={[type.h3, { color: colors.navy }]}>
                  {si + 1}. {stage.title}
                </Text>
                <Text style={[type.caption, { color: colors.mutedText }]}>
                  {done} of {stage.items.length}
                </Text>
              </View>
              {stage.items.map((item) => {
                const checked = p.checkedIds.includes(item.id);
                return (
                  <View key={item.id} style={styles.row}>
                    <Pressable
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked }}
                      accessibilityLabel={item.text}
                      onPress={() => p.toggleChecked(item.id)}
                      hitSlop={10}
                      style={({ pressed }) => [styles.tick, pressed && { opacity: 0.7 }]}>
                      <CheckNavy height={24} checked={checked} />
                      <Text
                        style={[
                          type.body,
                          { flex: 1, color: checked ? colors.mutedText : colors.navy },
                        ]}>
                        {item.text}
                      </Text>
                    </Pressable>
                    {item.lessonId ? (
                      <Pressable
                        accessibilityRole="link"
                        accessibilityLabel={`Learn more about: ${item.text}`}
                        onPress={() => router.push(`/lesson/${item.lessonId}`)}
                        hitSlop={8}
                        style={styles.learn}>
                        <Text style={[type.label, styles.learnText]}>Learn more</Text>
                      </Pressable>
                    ) : null}
                  </View>
                );
              })}
            </Card>
          );
        })}

        <Text style={[type.caption, { color: colors.mutedText }]}>{NOT_ADVICE}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  row: { gap: 2, paddingVertical: 6 },
  tick: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 4 },
  learn: { marginLeft: 36, alignSelf: 'flex-start', paddingVertical: 4 },
  learnText: { color: colors.navy, textDecorationLine: 'underline' },
});
