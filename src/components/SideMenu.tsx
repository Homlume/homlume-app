/**
 * Side menu that slides in from the left when you tap your name or picture on Home
 * (Freida's idea, 17 Dec 2026). A shortcut to everything about your account;
 * the Profile tab still has the same options.
 */
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import type { ComponentProps } from 'react';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Wordmark } from '@/components/Wordmark';
import { config } from '@/lib/config';
import { useAuth } from '@/state/auth';
import { useProgress } from '@/state/progress';
import { colors, fonts, radius, type } from '@/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];
type Item = { icon: IconName; label: string; onPress: () => void };

export function SideMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const p = useProgress();
  const auth = useAuth();
  const { width } = useWindowDimensions();
  const panelWidth = Math.min(320, width * 0.85);
  const x = useRef(new Animated.Value(-panelWidth)).current;
  const [visible, setVisible] = useState(open);

  useEffect(() => {
    if (open) {
      setVisible(true);
      Animated.timing(x, { toValue: 0, duration: 220, useNativeDriver: true }).start();
    } else {
      Animated.timing(x, { toValue: -panelWidth, duration: 180, useNativeDriver: true }).start(() =>
        setVisible(false),
      );
    }
  }, [open, panelWidth, x]);

  const go = (href: Href) => () => {
    onClose();
    router.push(href);
  };

  const sections: { title: string; items: Item[] }[] = [
    {
      title: 'Your account',
      items: [
        { icon: 'person-outline', label: 'Edit my details', onPress: go('/profile') },
        { icon: 'download-outline', label: 'Download my data', onPress: go('/profile') },
        { icon: 'trash-outline', label: 'Delete my account', onPress: go('/profile') },
      ],
    },
    {
      title: 'Your journey',
      items: [
        { icon: 'book-outline', label: 'Learning path', onPress: go('/learn') },
        { icon: 'calculator-outline', label: 'Cost calculator', onPress: go('/tools/calculator') },
        { icon: 'cash-outline', label: 'Mortgage calculator', onPress: go('/tools/mortgage') },
        { icon: 'checkbox-outline', label: 'Buying checklist', onPress: go('/tools/checklist') },
      ],
    },
    {
      title: 'Help and legal',
      items: [
        { icon: 'shield-checkmark-outline', label: 'Privacy policy', onPress: go('/privacy') },
        { icon: 'document-text-outline', label: 'Terms of use', onPress: go('/terms') },
        {
          icon: 'mail-outline',
          label: 'Contact us',
          onPress: () => {
            onClose();
            Linking.openURL(`mailto:${config.contactEmail}`);
          },
        },
      ],
    },
  ];

  const leave = async () => {
    onClose();
    if (auth.session) await auth.signOut();
    router.replace('/');
  };

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable
          style={styles.backdrop}
          accessibilityRole="button"
          accessibilityLabel="Close menu"
          onPress={onClose}
        />
        <Animated.View
          style={[styles.panel, { width: panelWidth, transform: [{ translateX: x }] }]}
          accessibilityViewIsModal>
          <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
            <ScrollView contentContainerStyle={styles.content}>
              <View style={styles.top}>
                <Wordmark size={20} />
                <Pressable
                  onPress={onClose}
                  accessibilityRole="button"
                  accessibilityLabel="Close menu"
                  hitSlop={12}>
                  <Ionicons name="close" size={26} color={colors.navy} />
                </Pressable>
              </View>

              <View style={styles.me}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{p.initials}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[type.h3, { color: colors.navy }]} numberOfLines={1}>
                    {p.name || 'Your name'}
                  </Text>
                  <Text style={[type.caption, { color: colors.mutedText }]} numberOfLines={1}>
                    {p.isDemo ? 'Demo mode' : p.email}
                  </Text>
                </View>
              </View>

              {sections.map((s) => (
                <View key={s.title} style={{ gap: 2 }}>
                  <Text style={[type.caption, styles.sectionTitle]}>{s.title.toUpperCase()}</Text>
                  {s.items.map((item) => (
                    <Pressable
                      key={item.label}
                      onPress={item.onPress}
                      accessibilityRole="button"
                      style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}>
                      <Ionicons name={item.icon} size={22} color={colors.navy} />
                      <Text style={styles.itemText}>{item.label}</Text>
                    </Pressable>
                  ))}
                </View>
              ))}

              <Pressable
                onPress={leave}
                accessibilityRole="button"
                style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}>
                <Ionicons name="log-out-outline" size={22} color={colors.navy} />
                <Text style={styles.itemText}>
                  {auth.session ? 'Log out' : 'Back to the welcome screen'}
                </Text>
              </Pressable>
            </ScrollView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row' },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(25, 40, 83, 0.45)',
  },
  panel: {
    height: '100%',
    backgroundColor: colors.background,
    borderTopRightRadius: radius.card,
    borderBottomRightRadius: radius.card,
  },
  content: { padding: 20, gap: 18 },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  me: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 14,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.headingBlack, fontSize: 16, color: colors.yellow },
  sectionTitle: { color: colors.mutedText, letterSpacing: 0.6, marginBottom: 2 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 46,
    paddingHorizontal: 8,
    borderRadius: radius.input,
  },
  itemPressed: { backgroundColor: colors.yellow },
  itemText: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.navy },
});
