import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, type } from '@/theme';

type Tone = 'sample' | 'accent' | 'navy' | 'outline';

/** Figma: Tag (Tone=Sample / Accent / Navy / Outline) */
export function Tag({ label, tone = 'sample' }: { label: string; tone?: Tone }) {
  return (
    <View style={[styles.base, styles[tone]]}>
      <Text style={[styles.text, tone === 'navy' && { color: colors.white }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  sample: { backgroundColor: colors.neutral },
  accent: { backgroundColor: colors.yellow },
  navy: { backgroundColor: colors.navy },
  outline: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
  text: { ...type.caption, color: colors.navy },
});
