/**
 * Homlume brand settings, taken from Freida's "BRAND KIT" frame and the
 * "Homlume/..." text styles in the Figma file. Change a value here and every
 * screen picks it up.
 */
import type { TextStyle } from 'react-native';

export const colors = {
  navy: '#192853', // Primary and main text
  yellow: '#FFE14F', // Accent (decorative: never yellow text on a light background)
  white: '#FFFFFF', // Cards, and text and icons on navy
  background: '#F7F8FC', // Screen background
  neutral: '#E5E5E5', // Progress track, "Sample data" tag
  mutedText: '#596678', // Secondary text and inactive tab icons
  border: '#D9DEE5', // Card, input and tab bar edges
} as const;

export const fonts = {
  heading: 'Nunito_800ExtraBold',
  headingBold: 'Nunito_700Bold',
  headingBlack: 'Nunito_900Black',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodyBold: 'Inter_600SemiBold',
  bodyHeavy: 'Inter_700Bold',
} as const;

/** The Figma text styles (Homlume/Display, H1, H2 ...). */
export const type = {
  display: { fontFamily: fonts.heading, fontSize: 30, lineHeight: 36 },
  h1: { fontFamily: fonts.heading, fontSize: 26, lineHeight: 32 },
  h2: { fontFamily: fonts.heading, fontSize: 20, lineHeight: 26 },
  h3: { fontFamily: fonts.headingBold, fontSize: 17, lineHeight: 22 },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 22 },
  bodySmall: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18 },
  label: { fontFamily: fonts.bodyBold, fontSize: 13, lineHeight: 16 },
  button: { fontFamily: fonts.bodyBold, fontSize: 16, lineHeight: 20 },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 11, lineHeight: 14 },
} satisfies Record<string, TextStyle>;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  screen: 20, // left and right screen padding in the designs
} as const;

export const radius = {
  input: 12,
  button: 14,
  card: 16,
  pill: 999,
} as const;
