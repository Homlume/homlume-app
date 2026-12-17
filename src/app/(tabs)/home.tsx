/**
 * Figma: 3 Home dashboard (11:276)
 * Uses SAMPLE progress. Two changes from Figma on purpose:
 *  - no strikethrough on finished items (Freida's decision, 13 Dec 2026)
 *  - the "Listings near you" card is left out: listings are not part of v1.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SideMenu } from '@/components/SideMenu';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StepStatus } from '@/components/ui/StepStatus';
import { Tag } from '@/components/ui/Tag';
import { lessons } from '@/data/lessons';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius, type } from '@/theme';

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const p = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = p.current;
  const pct = p.doneCount / p.total;

  // "This week": your next three lessons (or the last three once you have finished).
  const start = Math.min(Math.max((current?.id ?? lessons.length) - 1, 0), lessons.length - 3);
  const week = lessons.slice(start, start + 3).map((l) => ({
    key: `l${l.id}`,
    number: l.id,
    text: `Read: ${l.title}`,
    done: p.doneIds.includes(l.id),
    lessonId: l.id,
  }));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable
            onPress={() => setMenuOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Open your menu"
            hitSlop={6}
            style={({ pressed }) => [styles.me, pressed && { opacity: 0.7 }]}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{p.initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[type.bodySmall, { color: colors.mutedText }]}>{greeting()}</Text>
              <View style={styles.nameRow}>
                <Text style={[type.h2, { color: colors.navy }]}>Hi, {p.firstName}</Text>
                <Ionicons name="chevron-down" size={18} color={colors.navy} />
              </View>
            </View>
          </Pressable>
          {p.isDemo && <Tag label="Sample data" />}
        </View>
        <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

        <View style={styles.journey}>
          <Text style={[type.caption, { color: colors.yellow }]}>YOUR HOME JOURNEY</Text>
          <Text style={[type.h2, { color: colors.white }]}>
            {current
              ? `Step ${current.id} of ${p.total}: ${current.title}`
              : `All ${p.total} steps done`}
          </Text>
          <ProgressBar value={pct} tone="onNavy" />
          <View style={styles.row}>
            <Text style={[type.bodySmall, { color: colors.white }]}>
              {Math.round(pct * 100)}% complete
            </Text>
            <Text style={[type.bodySmall, { color: colors.white }]}>
              About {p.minutesLeft} min left
            </Text>
          </View>
        </View>

        {current && (
          <Card style={styles.next}>
            <Tag label="Next step" tone="accent" />
            <Text style={[type.h3, { color: colors.navy }]}>
              {current.nextTitle ?? current.title}
            </Text>
            <Text style={[type.bodySmall, { color: colors.mutedText }]}>
              {current.summary ? `${current.summary} ` : ''}
              {current.minutes} min read.
            </Text>
            <Button
              label={p.doneCount === 0 ? 'Start lesson' : 'Continue lesson'}
              onPress={() => router.push(`/lesson/${current.id}`)}
            />
          </Card>
        )}

        <Text style={[type.h3, { color: colors.navy }]}>This week</Text>
        <Card style={styles.week}>
          {week.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => router.push(`/lesson/${item.lessonId}`)}
              style={styles.weekRow}>
              <StepStatus state={item.done ? 'done' : 'upcoming'} number={item.number} />
              <Text
                style={[
                  type.body,
                  styles.weekText,
                  { color: item.done ? colors.mutedText : colors.navy },
                ]}>
                {item.text}
              </Text>
            </Pressable>
          ))}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 8, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  me: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fonts.headingBlack,
    fontSize: 16,
    letterSpacing: 0.32,
    color: colors.yellow,
  },
  journey: { backgroundColor: colors.navy, borderRadius: radius.card, padding: 18, gap: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  next: { gap: 8 },
  week: { padding: 14, gap: 12 },
  weekRow: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 32 },
  weekText: { flex: 1 },
});
