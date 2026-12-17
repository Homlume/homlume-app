import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';
import { Text, type ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fonts } from '@/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

// Each tab has its own icon: filled when selected, outline when not.
function tabIcon(selected: IconName, unselected: IconName) {
  return ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Ionicons name={focused ? selected : unselected} size={24} color={color as string} />
  );
}

// Tab names are drawn with our own Text so the Inter font is never clipped.
function tabLabel(title: string) {
  return ({ color }: { color: ColorValue }) => (
    <Text style={{ fontFamily: fonts.bodyBold, fontSize: 12, lineHeight: 16, color }}>{title}</Text>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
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
          paddingTop: 6,
          paddingBottom: 8 + insets.bottom,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home',
          tabBarLabel: tabLabel('Home'),
          tabBarIcon: tabIcon('home', 'home-outline') }}
      />
      <Tabs.Screen
        name="learn"
        options={{ title: 'Learn',
          tabBarLabel: tabLabel('Learn'),
          tabBarIcon: tabIcon('book', 'book-outline') }}
      />
      <Tabs.Screen
        name="tools"
        options={{ title: 'Tools',
          tabBarLabel: tabLabel('Tools'),
          tabBarIcon: tabIcon('calculator', 'calculator-outline') }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile',
          tabBarLabel: tabLabel('Profile'),
          tabBarIcon: tabIcon('person', 'person-outline') }}
      />
    </Tabs>
  );
}
