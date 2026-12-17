import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors, radius, type } from '@/theme';

type Props = TextInputProps & { label: string };

/** Figma: Input (label above a 52px white field) */
export function TextField({ label, style, ...input }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.mutedText}
        style={[styles.field, style]}
        accessibilityLabel={label}
        {...input}
      />
    </View>
  );
}

export const fieldStyles = StyleSheet.create({
  field: {
    height: 52,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.input,
    paddingHorizontal: 16,
    ...type.body,
    color: colors.navy,
  },
});

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { ...type.label, color: colors.navy },
  field: fieldStyles.field,
});
