import Ionicons from '@expo/vector-icons/Ionicons';
import { useVideoPlayer, VideoView } from 'expo-video';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, type } from '@/theme';

/**
 * The lesson's summary video. Until a video file is set in src/data/lesson-slides.ts
 * (video.url), it shows a "coming soon" card instead.
 */
export function LessonVideoCard({ url, title }: { url?: string; title: string }) {
  if (url) return <Player url={url} title={title} />;
  return (
    <View style={[styles.frame, styles.placeholder]} accessibilityLabel="Video coming soon">
      <View style={styles.play}>
        <Ionicons name="play" size={30} color={colors.navy} />
      </View>
      <Text style={[type.h3, { color: colors.white, textAlign: 'center' }]}>Video coming soon</Text>
      <Text style={[type.bodySmall, { color: colors.white, textAlign: 'center' }]}>
        A short video summary of this lesson will play here.
      </Text>
    </View>
  );
}

function Player({ url, title }: { url: string; title: string }) {
  const player = useVideoPlayer(url);
  return (
    <View style={styles.frame}>
      <VideoView
        player={player}
        style={StyleSheet.absoluteFill}
        nativeControls
        contentFit="contain"
        accessibilityLabel={`Video: ${title}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    aspectRatio: 16 / 9,
    maxHeight: 420,
    borderRadius: radius.card,
    overflow: 'hidden',
    backgroundColor: colors.navy,
  },
  placeholder: { alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 },
  play: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
});
