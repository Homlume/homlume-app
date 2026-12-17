import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/theme';

/** The "Homlume" wordmark with its yellow dot, as in the Brand kit. */
export function Wordmark({ size = 24 }: { size?: number }) {
  const dot = Math.round(size * 0.28);
  return (
    <View style={styles.row} accessibilityRole="header" accessibilityLabel="Homlume">
      <Text style={[styles.text, { fontSize: size, lineHeight: size * 1.2 }]}>Homlume</Text>
      <View
        style={[
          styles.dot,
          { width: dot, height: dot, borderRadius: dot / 2, marginBottom: size * 0.2 },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  text: { fontFamily: fonts.heading, color: colors.navy },
  dot: { backgroundColor: colors.yellow, marginLeft: 2 },
});
