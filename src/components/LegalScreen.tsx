import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackLink } from '@/components/ui/BackLink';
import type { LegalDoc } from '@/data/legal';
import { colors, type } from '@/theme';

export function LegalScreen({ doc }: { doc: LegalDoc }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <BackLink />
        <Text style={[type.h1, { color: colors.navy }]}>{doc.title}</Text>
        <Text style={[type.caption, { color: colors.mutedText }]}>{doc.status}</Text>
        <Text style={[type.body, { color: colors.navy }]}>{doc.intro}</Text>
        {doc.sections.map((s) => (
          <View key={s.heading} style={{ gap: 6 }}>
            <Text style={[type.h3, { color: colors.navy }]}>{s.heading}</Text>
            {s.paragraphs.map((p) => (
              <Text key={p} style={[type.body, { color: colors.navy }]}>
                {p}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 40 },
});
