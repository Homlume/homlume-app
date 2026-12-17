/**
 * Figma: 2 Sign up (11:224)
 * Creates a real account when Supabase is set up. In demo mode it just opens Home.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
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
import { TextField } from '@/components/ui/TextField';
import { ProvincePicker } from '@/components/ProvincePicker';
import { SocialSignIn } from '@/components/SocialSignIn';
import { Notice } from '@/components/ui/Notice';
import { useAuth } from '@/state/auth';
import { journeyStages, useProgress, type JourneyStage } from '@/state/progress';
import { colors, radius, type } from '@/theme';

export default function SignUpScreen() {
  const { setProfile } = useProgress();
  const auth = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [checkEmail, setCheckEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [stage, setStage] = useState<JourneyStage>('New to Canada');
  const [province, setProvince] = useState('Saskatchewan');
  const [agreed, setAgreed] = useState(false);

  const create = async () => {
    setError(undefined);
    if (!auth.accountsEnabled) {
      // Demo mode: nothing is saved.
      await setProfile({ name: name.trim() || undefined, stage, province });
      router.replace('/home');
      return;
    }
    if (!name.trim()) return setError('Please add your name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Please check your email address.');
    if (password.length < 8) return setError('Please use a password with at least 8 characters.');
    setBusy(true);
    const r = await auth.signUp({ fullName: name, email, password, journeyStage: stage, province });
    setBusy(false);
    if (r.error) return setError(r.error);
    if (r.needsEmailConfirmation) return setCheckEmail(true);
    router.replace('/home');
  };

  if (checkEmail) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.content}>
          <BackLink label="Back to log in" onPress={() => router.replace('/log-in')} />
          <Text style={[type.h1, { color: colors.navy }]}>Check your email</Text>
          <Text style={[type.body, { color: colors.navy }]}>
            We sent a link to {email.trim()}. Tap it to confirm your email, then log in.
          </Text>
          <Text style={[type.bodySmall, { color: colors.mutedText }]}>
            No email after a few minutes? Check your junk folder.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <BackLink />
          <View style={styles.heading}>
            <Text style={[type.h1, { color: colors.navy }]}>Create your free account</Text>
            <Text style={[type.body, { color: colors.mutedText }]}>
              Save your progress and come back anytime.
            </Text>
          </View>

          <SocialSignIn />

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

          <ProvincePicker value={province} onChange={setProvince} />

          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agreed }}
            onPress={() => setAgreed((a) => !a)}
            style={styles.agree}>
            <CheckNavy height={20} checked={agreed} />
            <Text style={[type.bodySmall, styles.agreeText]}>
              I agree to the{' '}
              <Text style={styles.link} onPress={() => router.push('/terms')}>
                Terms of Use
              </Text>{' '}
              and{' '}
              <Text style={styles.link} onPress={() => router.push('/privacy')}>
                Privacy Policy
              </Text>
              .
            </Text>
          </Pressable>

          <View style={{ flex: 1 }} />
          {error ? <Notice tone="error" text={error} /> : null}
          <Button
            label={busy ? 'Creating your account…' : 'Create account'}
            onPress={create}
            disabled={!agreed || busy}
          />
          <Pressable
            accessibilityRole="link"
            onPress={() => router.replace('/log-in')}
            style={styles.loginLink}>
            <Text style={[type.label, styles.center]}>
              Already have an account? <Text style={styles.underline}>Log in</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 28 },
  heading: { gap: 6 },
  group: { gap: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  agree: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44 },
  agreeText: { flex: 1, color: colors.navy },
  link: { fontFamily: type.label.fontFamily, textDecorationLine: 'underline' },
  underline: { textDecorationLine: 'underline' },
  center: { color: colors.navy, textAlign: 'center' },
  loginLink: { minHeight: 44, justifyContent: 'center' },
});
