import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { fieldStyles } from '@/components/ui/TextField';
import { provinces } from '@/state/progress';
import { colors, radius, type } from '@/theme';

/** Figma: Input with a dropdown arrow. Opens a list of all provinces and territories. */
export function ProvincePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (p: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 8 }}>
      <Text style={[type.label, { color: colors.navy }]}>Province</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Province: ${value}. Tap to change.`}
        onPress={() => setOpen(true)}
        style={[fieldStyles.field, styles.select]}>
        <Text style={[type.body, { color: colors.mutedText, flex: 1 }]}>{value}</Text>
        <Text style={[type.body, { color: colors.mutedText }]}>▾</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <Pressable
          style={styles.backdrop}
          onPress={() => setOpen(false)}
          accessibilityLabel="Close"
        />
        <View style={styles.sheet}>
          <Text style={[type.h3, { color: colors.navy, marginBottom: 8 }]}>
            Choose your province
          </Text>
          <ScrollView>
            {provinces.map((p) => (
              <Pressable
                key={p}
                accessibilityRole="radio"
                accessibilityState={{ selected: p === value }}
                onPress={() => {
                  onChange(p);
                  setOpen(false);
                }}
                style={[styles.option, p === value && styles.optionSelected]}>
                <Text style={[type.body, { color: colors.navy }]}>{p}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  select: { flexDirection: 'row', alignItems: 'center' },
  backdrop: { flex: 1, backgroundColor: 'rgba(25, 40, 83, 0.4)' },
  sheet: {
    maxHeight: '60%',
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    padding: 20,
    paddingBottom: 36,
  },
  option: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: radius.input,
  },
  optionSelected: { backgroundColor: colors.background },
});
