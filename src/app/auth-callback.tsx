/**
 * The app opens here after Google, Apple (on Android) or the "confirm your
 * email" link. It finishes signing in, then goes to Home.
 */
import * as Linking from 'expo-linking';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useAuth } from '@/state/auth';
import { colors, type } from '@/theme';

export default function AuthCallback() {
  const { completeFromLink, session } = useAuth();
  const url = Linking.useLinkingURL();
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!url || session) return;
    completeFromLink(url).then((r) => {
      if (r.error) setError(r.error);
      setDone(true);
    });
  }, [url, session, completeFromLink]);

  if (session) return <Redirect href="/home" />;
  if (done && !error) return <Redirect href="/log-in" />;

  return (
    <View style={styles.wrap}>
      {error ? (
        <Text style={[type.body, { color: colors.navy, textAlign: 'center' }]}>{error}</Text>
      ) : (
        <>
          <ActivityIndicator color={colors.navy} />
          <Text style={[type.body, { color: colors.navy }]}>Signing you in…</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: colors.background,
  },
});
