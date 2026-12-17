/** Opened from the "set a new password" email link. */
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Notice } from '@/components/ui/Notice';
import { TextField } from '@/components/ui/TextField';
import { useAuth } from '@/state/auth';
import { colors, type } from '@/theme';

export default function ResetPasswordScreen() {
  const { completeFromLink, updatePassword, session } = useAuth();
  const url = Linking.useLinkingURL();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (url && !session) completeFromLink(url).then((r) => r.error && setError(r.error));
  }, [url, session, completeFromLink]);

  const save = async () => {
    setError(undefined);
    if (password.length < 8) return setError('Please use a password with at least 8 characters.');
    setBusy(true);
    const r = await updatePassword(password);
    setBusy(false);
    if (r.error) return setError(r.error);
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={[type.h1, { color: colors.navy }]}>Set a new password</Text>
        {!session && !error ? (
          <Text style={[type.body, { color: colors.mutedText }]}>Checking your link…</Text>
        ) : null}
        <TextField
          label="New password"
          placeholder="At least 8 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoComplete="new-password"
          textContentType="newPassword"
        />
        {error ? <Notice tone="error" text={error} /> : null}
        <Button
          label={busy ? 'Saving…' : 'Save new password'}
          onPress={save}
          disabled={busy || !session}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 24 },
});
