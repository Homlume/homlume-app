/**
 * "Continue with Google / Apple" buttons. Hidden until each one is set up and
 * switched on in .env (see docs/accounts-setup.md).
 */
import * as AppleAuthentication from 'expo-apple-authentication';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Notice } from '@/components/ui/Notice';
import { config } from '@/lib/config';
import { useAuth } from '@/state/auth';
import { colors, radius, type } from '@/theme';

export function SocialSignIn() {
  const { accountsEnabled, signInWithGoogle, signInWithApple } = useAuth();
  const [error, setError] = useState<string>();
  const [appleNative, setAppleNative] = useState(false);

  useEffect(() => {
    if (Platform.OS === 'ios') AppleAuthentication.isAvailableAsync().then(setAppleNative);
  }, []);

  const showGoogle = accountsEnabled && config.googleEnabled;
  const showApple = accountsEnabled && config.appleEnabled;
  if (!showGoogle && !showApple) return null;

  const run = async (fn: () => Promise<{ error?: string }>) => {
    setError(undefined);
    const r = await fn();
    if (r.error) setError(r.error);
    else router.replace('/home');
  };

  return (
    <View style={styles.wrap}>
      {showApple &&
        (appleNative ? (
          // Apple asks apps to use its own button on iPhone.
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
            cornerRadius={radius.button}
            style={styles.appleNative}
            onPress={() => run(signInWithApple)}
          />
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => run(signInWithApple)}
            style={[styles.btn, styles.apple]}>
            <Text style={[type.button, { color: colors.white }]}>Continue with Apple</Text>
          </Pressable>
        ))}
      {showGoogle && (
        <Pressable
          accessibilityRole="button"
          onPress={() => run(signInWithGoogle)}
          style={[styles.btn, styles.google]}>
          <Text style={[type.button, { color: colors.navy }]}>Continue with Google</Text>
        </Pressable>
      )}
      {error ? <Notice tone="error" text={error} /> : null}
      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={[type.caption, { color: colors.mutedText }]}>or use your email</Text>
        <View style={styles.line} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  btn: { height: 52, borderRadius: radius.button, alignItems: 'center', justifyContent: 'center' },
  apple: { backgroundColor: '#000000' },
  appleNative: { height: 52, width: '100%' },
  google: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
});
