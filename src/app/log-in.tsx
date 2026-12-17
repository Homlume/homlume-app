/**
 * Log in (no Figma frame yet: built in the same style as Sign up).
 * Email and password, "Forgot password?", and Google / Apple when switched on.
 */
import { Redirect, router } from 'expo-router';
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

import { SocialSignIn } from '@/components/SocialSignIn';
import { BackLink } from '@/components/ui/BackLink';
import { Button } from '@/components/ui/Button';
import { Notice } from '@/components/ui/Notice';
import { TextField } from '@/components/ui/TextField';
import { useAuth } from '@/state/auth';
import { colors, type } from '@/theme';

export default function LogInScreen() {
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();
  const [info, setInfo] = useState<string>();

  // Demo mode has no accounts: go straight to the app.
  if (!auth.accountsEnabled) return <Redirect href="/home" />;
  if (auth.session) return <Redirect href="/home" />;

  const logIn = async () => {
    setError(undefined);
    setInfo(undefined);
    if (!email.trim() || !password) return setError('Please enter your email and password.');
    setBusy(true);
    const r = await auth.signIn(email, password);
    setBusy(false);
    if (r.error) return setError(r.error);
    router.replace('/home');
  };

  const forgot = async () => {
    setError(undefined);
    setInfo(undefined);
    if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      return setError('Type your email above first, then tap "Forgot password?" again.');
    const r = await auth.sendPasswordReset(email);
    if (r.error) return setError(r.error);
    setInfo(`If ${email.trim()} has an account, we sent it a link to set a new password.`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <BackLink />
          <View style={{ gap: 6 }}>
            <Text style={[type.h1, { color: colors.navy }]}>Welcome back</Text>
            <Text style={[type.body, { color: colors.mutedText }]}>
              Log in to pick up where you left off.
            </Text>
          </View>

          <SocialSignIn />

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
            placeholder="Your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="current-password"
            textContentType="password"
            onSubmitEditing={logIn}
          />
          <Pressable accessibilityRole="button" onPress={forgot} style={styles.link}>
            <Text style={[type.label, styles.underline]}>Forgot password?</Text>
          </Pressable>

          {error ? <Notice tone="error" text={error} /> : null}
          {info ? <Notice text={info} /> : null}

          <View style={{ flex: 1 }} />
          <Button label={busy ? 'Logging in…' : 'Log in'} onPress={logIn} disabled={busy} />
          <Pressable
            accessibilityRole="link"
            onPress={() => router.replace('/sign-up')}
            style={styles.link}>
            <Text style={[type.label, { color: colors.navy, textAlign: 'center' }]}>
              New to Homlume? <Text style={styles.underline}>Create a free account</Text>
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
  link: { minHeight: 44, justifyContent: 'center' },
  underline: { color: colors.navy, textDecorationLine: 'underline' },
});
