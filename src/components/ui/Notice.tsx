import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, type } from '@/theme';

/** A short message box: "error" for problems, "info" for good news or next steps. */
export function Notice({
  tone = 'info',
  title,
  text,
}: {
  tone?: 'info' | 'error';
  title?: string;
  text: string;
}) {
  return (
    <View
      accessibilityRole="alert"
      style={[styles.box, tone === 'error' ? styles.error : styles.info]}>
      {title ? <Text style={[type.label, { color: colors.navy }]}>{title}</Text> : null}
      <Text style={[type.bodySmall, { color: colors.navy }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: radius.input, padding: 14, gap: 4, borderWidth: 1.5 },
  info: { backgroundColor: colors.white, borderColor: colors.navy },
  // Not red: the brand has no red, so errors use a navy edge with a warning title.
  error: { backgroundColor: '#FFF4F2', borderColor: '#B3261E' },
});
