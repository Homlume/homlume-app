import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, type } from '@/theme';

/** Figma: Chip (State=Default / Selected) */
export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={4}
      style={[styles.base, selected ? styles.selected : styles.default]}>
      <Text style={[styles.text, selected && { color: colors.white }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: radius.pill, borderWidth: 1.5 },
  default: { backgroundColor: colors.white, borderColor: colors.border },
  selected: { backgroundColor: colors.navy, borderColor: colors.navy },
  text: { ...type.label, color: colors.navy },
});
