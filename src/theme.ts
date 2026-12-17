/**
 * Homlume brand settings, taken from Freida's "BRAND KIT" frame in Figma.
 * Change a colour or font here and every screen picks it up.
 */

export const colors = {
  navy: '#192853', // Primary and main text
  yellow: '#FFE14F', // Accent (decorative: never yellow text on a light background)
  white: '#FFFFFF', // Text and icons on navy
  background: '#F7F8FC', // Screen background
  neutral: '#E5E5E5',
  mutedText: '#596678', // Secondary text and inactive tab icons
  border: '#D9DEE5',
} as const;

export const fonts = {
  // Nunito ExtraBold is the wordmark and heading font.
  heading: 'Nunito_800ExtraBold',
  // Inter is the font for everything else in the app.
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodyBold: 'Inter_600SemiBold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  card: 16,
  pill: 999,
} as const;
