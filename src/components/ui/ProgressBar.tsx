import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

type Props = {
  /** 0 to 1 */
  value: number;
  /** "light" = navy fill on grey (default). "onNavy" = yellow fill on white, for navy cards. */
  tone?: 'light' | 'onNavy';
};

/** Figma: Progress bar (10:208) */
export function ProgressBar({ value, tone = 'light' }: Props) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct) }}
      style={[
        styles.track,
        { backgroundColor: tone === 'onNavy' ? colors.white : colors.neutral },
      ]}>
      <View
        style={[
          styles.fill,
          { width: `${pct}%`, backgroundColor: tone === 'onNavy' ? colors.yellow : colors.navy },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: 4, overflow: 'hidden', width: '100%' },
  fill: { height: '100%', borderRadius: 4 },
});
