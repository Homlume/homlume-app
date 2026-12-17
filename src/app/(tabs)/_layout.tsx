import { Redirect, Tabs } from 'expo-router';
import type { ComponentType } from 'react';
import { Text, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeIcon, LearnIcon, ProfileIcon, ToolsIcon } from '@/components/ui/icons';
import { useAuth } from '@/state/auth';
import { colors, fonts } from '@/theme';

type IconComponent = ComponentType<{ color?: string; size?: number }>;

// Figma: Tab bar (10:220). Selected tab is navy and bold, the others muted grey.
function tabIcon(Icon: IconComponent) {
  return ({ color }: { color: ColorValue }) => <Icon color={color as string} />;
}

// Tab names are drawn with our own Text so the Inter font is never clipped.
function tabLabel(title: string) {
  return ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Text
      style={{
        fontFamily: focused ? fonts.bodyHeavy : fonts.bodyMedium,
        fontSize: 11,
        lineHeight: 14,
        marginTop: 4,
        color,
      }}>
      {title}
    </Text>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { accountsEnabled, session } = useAuth();
  // With accounts switched on, you must be logged in to see the tabs.
  if (accountsEnabled && !session) return <Redirect href="/" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.navy,
        tabBarInactiveTintColor: colors.mutedText,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          height: 64 + insets.bottom,
          paddingTop: 10,
          paddingBottom: 8 + insets.bottom,
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{ title: 'Home', tabBarLabel: tabLabel('Home'), tabBarIcon: tabIcon(HomeIcon) }}
      />
      <Tabs.Screen
        name="learn"
        options={{ title: 'Learn', tabBarLabel: tabLabel('Learn'), tabBarIcon: tabIcon(LearnIcon) }}
      />
      <Tabs.Screen
        name="tools"
        options={{ title: 'Tools', tabBarLabel: tabLabel('Tools'), tabBarIcon: tabIcon(ToolsIcon) }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarLabel: tabLabel('Profile'),
          tabBarIcon: tabIcon(ProfileIcon),
        }}
      />
    </Tabs>
  );
}
