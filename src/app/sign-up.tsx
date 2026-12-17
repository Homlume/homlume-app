/**
 * Figma: 2 Sign up (11:224)
 * Look and feel only: nothing is sent or saved yet. Real accounts come in build step 4.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackLink } from '@/components/ui/BackLink';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { CheckNavy } from '@/components/ui/icons';
import { fieldStyles, TextField } from '@/components/ui/TextField';
import { journeyStages, useSampleProgress, type JourneyStage } from '@/state/sample-progress';
import { colors, radius, type } from '@/theme';

const provinces = [
  'Alberta',
  'British Columbia',
  'Manitoba',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Northwest Territories',
  'Nova Scotia',
  'Nunavut',
  'Ontario',
  'Prince Edward Island',
  'Quebec',
  'Saskatchewan',
  'Yukon',
];

export default function SignUpScreen() {
  const { setProfile } = useSampleProgress();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [stage, setStage] = useState<JourneyStage>('New to Canada');
  const [province, setProvince] = useState('Saskatchewan');
  const [agreed, setAgreed] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  const create = () => {
    setProfile({ name: name.trim() || undefined, stage, province });
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <BackLink />
          <View style={styles.heading}>
            <Text style={[type.h1, { color: colors.navy }]}>Create your free account</Text>
            <Text style={[type.body, { color: colors.mutedText }]}>
              Save your progress and come back anytime.
            </Text>
          </View>

          <TextField
            label="Full name"
            placeholder="Your name"
            value={name}
            onChangeText={setName}
            autoComplete="name"
            textContentType="name"
          />
          <TextField
            label="Email"
            placeholder="name@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            textContentType="emailAddress"
          />
          <TextField
            label="Password"
            placeholder="At least 8 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="new-password"
            textContentType="newPassword"
          />

          <View style={styles.group}>
            <Text style={[type.label, { color: colors.navy }]}>Where are you in your journey?</Text>
            <View style={styles.chips} accessibilityRole="radiogroup">
              {journeyStages.map((s) => (
                <Chip key={s} label={s} selected={stage === s} onPress={() => setStage(s)} />
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <Text style={[type.label, { color: colors.navy }]}>Province</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Province: ${province}. Tap to change.`}
              onPress={() => setPickerOpen(true)}
              style={[fieldStyles.field, styles.select]}>
              <Text style={[type.body, { color: colors.mutedText, flex: 1 }]}>{province}</Text>
              <Text style={[type.body, { color: colors.mutedText }]}>▾</Text>
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
            onPress={() => setAgreed((a) => !a)}
            style={styles.agree}>
            <CheckNavy height={20} checked={agreed} />
            <Text style={[type.bodySmall, styles.agreeText]}>
              I agree to the <Text style={styles.link}>Terms of Use</Text> and{' '}
              <Text style={styles.link}>Privacy Policy</Text>.
            </Text>
          </Pressable>

          <View style={{ flex: 1 }} />
          <Button label="Create account" onPress={create} disabled={!agreed} />
          <Pressable accessibilityRole="link" onPress={() => router.replace('/home')} style={styles.loginLink}>
            <Text style={[type.label, styles.center]}>
              Already have an account? <Text style={styles.underline}>Log in</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal visible={pickerOpen} transparent animationType="slide" onRequestClose={() => setPickerOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setPickerOpen(false)} accessibilityLabel="Close" />
        <View style={styles.sheet}>
          <Text style={[type.h3, { color: colors.navy, marginBottom: 8 }]}>Choose your province</Text>
          <ScrollView>
            {provinces.map((p) => (
              <Pressable
                key={p}
                accessibilityRole="radio"
                accessibilityState={{ selected: p === province }}
                onPress={() => {
                  setProvince(p);
                  setPickerOpen(false);
                }}
                style={[styles.option, p === province && styles.optionSelected]}>
                <Text style={[type.body, { color: colors.navy }]}>{p}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  heading: { gap: 6 },
  group: { gap: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  select: { flexDirection: 'row', alignItems: 'center' },
  agree: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  agreeText: { flex: 1, color: colors.navy },
  link: { fontFamily: type.label.fontFamily, textDecorationLine: 'underline' },
  underline: { textDecorationLine: 'underline' },
  center: { color: colors.navy, textAlign: 'center' },
  loginLink: { minHeight: 44, justifyContent: 'center' },
  backdrop: { flex: 1, backgroundColor: 'rgba(25, 40, 83, 0.4)' },
  sheet: {
    maxHeight: '60%',
    backgroundColor: colors.white,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    padding: 20,
    paddingBottom: 36,
  },
  option: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 12, borderRadius: radius.input },
  optionSelected: { backgroundColor: colors.background },
});
