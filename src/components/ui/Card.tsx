import { StyleSheet, View, type ViewProps } from 'react-native';

import { colors, radius } from '@/theme';

/** White card with a light border and 16px corners, as used across the designs. */
export function Card({ style, ...props }: ViewProps) {
  return <View style={[styles.card, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
});
