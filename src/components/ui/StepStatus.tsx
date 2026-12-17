import { StyleSheet, Text, View } from 'react-native';

import { CheckDone } from '@/components/ui/icons';
import { colors, type } from '@/theme';

export type StepState = 'done' | 'current' | 'upcoming';

/** Figma: Step status (State=Done / Current / Upcoming), 32px */
export function StepStatus({ state, number }: { state: StepState; number: number }) {
  if (state === 'done') {
    return (
      <View style={styles.box} accessibilityLabel="Done">
        <CheckDone height={32} />
      </View>
    );
  }
  const current = state === 'current';
  return (
    <View style={[styles.box, styles.circle, current ? styles.current : styles.upcoming]}>
      <Text style={[type.label, { color: current ? colors.white : colors.mutedText }]}>
        {number}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  circle: { borderRadius: 16 },
  current: { backgroundColor: colors.navy },
  upcoming: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border },
});
