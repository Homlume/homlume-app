/**
 * Profile: your details, download your data, delete your account, log out,
 * and the privacy policy and terms. (Figma frame 9 is for a later version;
 * this keeps to the v1 plan.)
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProvincePicker } from '@/components/ProvincePicker';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Notice } from '@/components/ui/Notice';
import { Tag } from '@/components/ui/Tag';
import { TextField } from '@/components/ui/TextField';
import { config } from '@/lib/config';
import { useAuth } from '@/state/auth';
import { journeyStages, useProgress, type JourneyStage } from '@/state/progress';
import { colors, fonts, type } from '@/theme';

export default function ProfileScreen() {
  const p = useProgress();
  const auth = useAuth();
  const [name, setName] = useState(p.name);
  const [stage, setStage] = useState<JourneyStage>(p.stage);
  const [province, setProvince] = useState(p.province);
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [message, setMessage] = useState<{ tone: 'info' | 'error'; text: string }>();

  // Refresh the form when your saved details finish loading.
  useEffect(() => {
    setName(p.name);
    setStage(p.stage);
    setProvince(p.province);
  }, [p.name, p.stage, p.province]);

  const changed = name !== p.name || stage !== p.stage || province !== p.province;

  const save = async () => {
    await p.setProfile({ name, stage, province });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const download = async () => {
    const json = await p.exportData();
    await Share.share({ title: 'My Homlume data', message: json });
  };

  const remove = async () => {
    setMessage(undefined);
    const r = await auth.deleteAccount();
    if (r.error) return setMessage({ tone: 'error', text: r.error });
    router.replace('/');
  };

  const logOut = async () => {
    await auth.signOut();
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{p.initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[type.h2, { color: colors.navy }]}>{p.name || 'Your profile'}</Text>
            <Text style={[type.bodySmall, { color: colors.mutedText }]}>
              {p.isDemo ? 'Demo mode' : p.email}
            </Text>
          </View>
          {p.isDemo && <Tag label="Sample data" />}
        </View>

        {!auth.accountsEnabled && (
          <Notice
            title="Accounts are not switched on yet"
            text="This is a demo: nothing you change here is saved. Accounts turn on once Supabase is set up."
          />
        )}

        <Card style={styles.card}>
          <Text style={[type.h3, { color: colors.navy }]}>Your details</Text>
          <TextField
            label="Full name"
            value={name}
            onChangeText={setName}
            placeholder="Your name"
          />
          <View style={{ gap: 8 }}>
            <Text style={[type.label, { color: colors.navy }]}>Where are you in your journey?</Text>
            <View style={styles.chips}>
              {journeyStages.map((s) => (
                <Chip key={s} label={s} selected={stage === s} onPress={() => setStage(s)} />
              ))}
            </View>
          </View>
          <ProvincePicker value={province} onChange={setProvince} />
          <Button label={saved ? 'Saved' : 'Save changes'} onPress={save} disabled={!changed} />
        </Card>

        {!p.isDemo && (
          <Card style={styles.card}>
            <Text style={[type.h3, { color: colors.navy }]}>Your data</Text>
            <Text style={[type.bodySmall, { color: colors.mutedText }]}>
              You can get a copy of everything we keep about you, or delete it all.
            </Text>
            <Button label="Download my data" variant="secondary" onPress={download} />
            {!confirmDelete ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => setConfirmDelete(true)}
                style={styles.link}>
                <Text style={[type.label, styles.danger]}>Delete my account</Text>
              </Pressable>
            ) : (
              <View style={styles.confirm}>
                <Text style={[type.label, { color: colors.navy }]}>Delete your account?</Text>
                <Text style={[type.bodySmall, { color: colors.navy }]}>
                  This removes your account, details and progress for good. It cannot be undone.
                </Text>
                <View style={styles.row}>
                  <Button
                    label="Cancel"
                    variant="secondary"
                    onPress={() => setConfirmDelete(false)}
                    style={{ flex: 1 }}
                  />
                  <Pressable accessibilityRole="button" onPress={remove} style={styles.deleteBtn}>
                    <Text style={[type.button, { color: colors.white }]}>Delete</Text>
                  </Pressable>
                </View>
              </View>
            )}
            {message ? <Notice tone={message.tone} text={message.text} /> : null}
          </Card>
        )}

        <Card style={styles.card}>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/privacy')}
            style={styles.link}>
            <Text style={[type.body, styles.underline]}>Privacy Policy</Text>
          </Pressable>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/terms')}
            style={styles.link}>
            <Text style={[type.body, styles.underline]}>Terms of Use</Text>
          </Pressable>
          <Pressable
            accessibilityRole="link"
            onPress={() => Linking.openURL(`mailto:${config.contactEmail}`)}
            style={styles.link}>
            <Text style={[type.body, styles.underline]}>Contact us: {config.contactEmail}</Text>
          </Pressable>
        </Card>

        {auth.session ? <Button label="Log out" variant="secondary" onPress={logOut} /> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { gap: 14, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.headingBlack, fontSize: 18, color: colors.yellow },
  card: { gap: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  link: { minHeight: 44, justifyContent: 'center' },
  underline: { color: colors.navy, textDecorationLine: 'underline' },
  danger: { color: '#B3261E', textDecorationLine: 'underline' },
  confirm: { gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#FFF4F2' },
  row: { flexDirection: 'row', gap: 12 },
  deleteBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#B3261E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
