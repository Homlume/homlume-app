/**
 * Lesson as slides: 5 to 8 slides with mini quizzes, moved through with Next and Back,
 * then a last page with the summary video, sources and "Mark as done".
 * Text, quizzes and video scripts: src/data/lesson-slides.ts (in-depth lessons)
 * and src/data/lessons.ts (sources, and older lessons shown as slides).
 */
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LessonVideoCard } from '@/components/LessonVideoCard';
import { BackLink } from '@/components/ui/BackLink';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Bullet } from '@/components/ui/icons';
import { Tag } from '@/components/ui/Tag';
import {
  FACTS_CHECKED_ON,
  getLesson,
  lessons,
  NOT_ADVICE,
  slidesFor,
  type Lesson,
  type Slide,
} from '@/data/lessons';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius, type } from '@/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(Number(id));
  const p = useProgress();
  const [page, setPage] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const scroll = useRef<ScrollViewInstance>(null);

  const backToPath = () => (router.canGoBack() ? router.back() : router.replace('/learn'));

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

  const slides = slidesFor(lesson);
  const total = slides.length + 1; // + the video page
  const onVideoPage = page === slides.length;
  const slide = slides[page];
  const quizWaiting = slide?.kind === 'quiz' && answers[page] === undefined;
  const done = p.doneIds.includes(lesson.id);
  const saved = p.savedIds.includes(lesson.id);

  const goTo = (n: number) => {
    setPage(Math.max(0, Math.min(total - 1, n)));
    scroll.current?.scrollTo({ y: 0, animated: false });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <BackLink label="Learn path" onPress={backToPath} />
          <Text style={[type.label, { color: colors.mutedText }]}>
            Lesson {lesson.id} of {lessons.length}
          </Text>
        </View>
        <View
          style={styles.dots}
          accessibilityRole="progressbar"
          accessibilityLabel={`Page ${page + 1} of ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <View key={i} style={[styles.dot, i <= page && styles.dotOn]} />
          ))}
        </View>
      </View>

      <ScrollView ref={scroll} contentContainerStyle={styles.content}>
        {page === 0 && (
          <View style={{ gap: 8 }}>
            <Tag label={`Lesson ${lesson.id} · ${lesson.minutes} min`} tone="outline" />
            <Text style={[type.h1, { color: colors.navy }]}>{lesson.headline}</Text>
          </View>
        )}

        {onVideoPage ? (
          <VideoPage lesson={lesson} />
        ) : slide.kind === 'quiz' ? (
          <Quiz
            slide={slide}
            chosen={answers[page]}
            onChoose={(i) => setAnswers((a) => ({ ...a, [page]: i }))}
          />
        ) : (
          <ContentSlide slide={slide} />
        )}
      </ScrollView>

      <View style={styles.footer}>
        {onVideoPage ? (
          <>
            <Button
              label={saved ? 'Saved' : 'Save'}
              variant="secondary"
              onPress={() => p.toggleSaved(lesson.id)}
              style={{ flex: 1 }}
            />
            <Button
              label={done ? 'Done' : 'Mark as done'}
              onPress={() => {
                if (!done) p.markDone(lesson.id);
                backToPath();
              }}
              style={{ flex: 1 }}
            />
          </>
        ) : (
          <>
            <Button
              label="Back"
              variant="secondary"
              disabled={page === 0}
              onPress={() => goTo(page - 1)}
              style={{ flex: 1 }}
            />
            <Button
              label={
                quizWaiting
                  ? 'Pick an answer'
                  : page === slides.length - 1
                    ? 'Watch summary'
                    : 'Next'
              }
              disabled={quizWaiting}
              onPress={() => goTo(page + 1)}
              style={{ flex: 1.4 }}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

function ContentSlide({ slide }: { slide: Extract<Slide, { kind: 'content' }> }) {
  return (
    <View style={{ gap: 14 }}>
      <Text style={[type.h2, { color: colors.navy }]}>{slide.title}</Text>
      {slide.body?.map((t) => (
        <Text key={t} style={[type.body, { color: colors.navy }]}>
          {t}
        </Text>
      ))}
      {slide.points && (
        <Card style={{ gap: 10 }}>
          {slide.points.map((item) => (
            <View key={item} style={styles.bulletRow}>
              <Bullet />
              <Text style={[type.body, { color: colors.navy, flex: 1 }]}>{item}</Text>
            </View>
          ))}
        </Card>
      )}
      {slide.example && (
        <View style={styles.example}>
          <Text style={[type.label, { color: colors.yellow }]}>
            {slide.example.title.toUpperCase()}
          </Text>
          {slide.example.lines.map((l) => (
            <Text key={l} style={[type.body, { color: colors.white }]}>
              {l}
            </Text>
          ))}
        </View>
      )}
      {slide.after?.map((t) => (
        <Text key={t} style={[type.body, { color: colors.navy }]}>
          {t}
        </Text>
      ))}
      {slide.tip && (
        <View style={styles.tip}>
          <Text style={[type.label, { color: colors.navy }]}>{slide.tip.title}</Text>
          <Text style={[type.bodySmall, { color: colors.navy }]}>{slide.tip.text}</Text>
        </View>
      )}
    </View>
  );
}

function Quiz({
  slide,
  chosen,
  onChoose,
}: {
  slide: Extract<Slide, { kind: 'quiz' }>;
  chosen?: number;
  onChoose: (i: number) => void;
}) {
  const answered = chosen !== undefined;
  const right = chosen === slide.answer;
  return (
    <View style={{ gap: 14 }}>
      <Tag label="Quick check" tone="accent" />
      <Text style={[type.h2, { color: colors.navy }]}>{slide.question}</Text>
      <View style={{ gap: 10 }}>
        {slide.options.map((opt, i) => {
          const isAnswer = i === slide.answer;
          const isChosen = i === chosen;
          return (
            <Pressable
              key={opt}
              accessibilityRole="radio"
              accessibilityState={{ selected: isChosen, disabled: answered }}
              disabled={answered}
              onPress={() => onChoose(i)}
              style={({ pressed }) => [
                styles.option,
                answered && isAnswer && styles.optionRight,
                answered && isChosen && !isAnswer && styles.optionWrong,
                pressed && { opacity: 0.8 },
              ]}>
              <Text style={[styles.optionText, answered && isAnswer && { color: colors.white }]}>
                {opt}
              </Text>
              {answered && isAnswer ? <Text style={styles.mark}>✓</Text> : null}
            </Pressable>
          );
        })}
      </View>
      {answered && (
        <View style={[styles.feedback, right ? styles.feedbackRight : styles.feedbackWrong]}>
          <Text style={[type.label, { color: colors.navy }]}>
            {right ? 'That’s right!' : 'Not quite.'}
          </Text>
          <Text style={[type.bodySmall, { color: colors.navy }]}>{slide.explain}</Text>
        </View>
      )}
    </View>
  );
}

function VideoPage({ lesson }: { lesson: Lesson }) {
  const keyPoints = lesson.video?.keyPoints;
  return (
    <View style={{ gap: 14 }}>
      <Text style={[type.h2, { color: colors.navy }]}>Lesson summary</Text>
      <LessonVideoCard url={lesson.video?.url} title={lesson.title} />
      {lesson.video?.url ? (
        <Text style={[type.caption, { color: colors.mutedText }]}>
          This video uses an AI-generated presenter.
        </Text>
      ) : null}
      {keyPoints && (
        <Card style={{ gap: 10 }}>
          <Text style={[type.h3, { color: colors.navy }]}>In short</Text>
          {keyPoints.map((k) => (
            <View key={k} style={styles.bulletRow}>
              <Bullet />
              <Text style={[type.body, { color: colors.navy, flex: 1 }]}>{k}</Text>
            </View>
          ))}
        </Card>
      )}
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
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { gap: 10, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 6 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dots: { flexDirection: 'row', gap: 4 },
  dot: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.neutral },
  dotOn: { backgroundColor: colors.navy },
  content: { flexGrow: 1, gap: 14, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  example: { backgroundColor: colors.navy, borderRadius: radius.card, padding: 16, gap: 6 },
  tip: { backgroundColor: colors.yellow, borderRadius: radius.card, padding: 16, gap: 4 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: radius.input,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  optionRight: { backgroundColor: colors.navy, borderColor: colors.navy },
  optionWrong: { borderColor: '#B3261E', backgroundColor: '#FFF4F2' },
  optionText: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.navy },
  mark: { fontFamily: fonts.bodyBold, fontSize: 18, color: colors.yellow },
  feedback: { borderRadius: radius.input, padding: 14, gap: 4, borderWidth: 1.5 },
  feedbackRight: { backgroundColor: colors.white, borderColor: colors.navy },
  feedbackWrong: { backgroundColor: '#FFF4F2', borderColor: '#B3261E' },
  sources: { gap: 6, marginTop: 4 },
  sourceRow: { minHeight: 32, justifyContent: 'center' },
  sourceText: { color: colors.navy, textDecorationLine: 'underline' },
});
