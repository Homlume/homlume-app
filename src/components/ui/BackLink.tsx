import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, type } from '@/theme';

/** "‹  Back" link with a 44px tap area (from the design review). */
export function BackLink({ label = 'Back', onPress }: { label?: string; onPress?: () => void }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={onPress ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
      hitSlop={8}
      style={styles.link}>
      <Text style={[type.label, { color: colors.navy }]}>{`‹  ${label}`}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
});
