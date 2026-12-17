/**
 * App settings read from the .env file (see .env.example).
 * Only EXPO_PUBLIC_ values reach the app, and they are not secret: never put a
 * Supabase secret or service_role key here.
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

export const config = {
  supabaseUrl: url,
  supabaseKey: key,
  /** false = demo mode: no accounts, sample progress kept in memory only */
  accountsEnabled: url.length > 0 && key.length > 0,
  googleEnabled: process.env.EXPO_PUBLIC_ENABLE_GOOGLE_SIGN_IN === 'true',
  appleEnabled: process.env.EXPO_PUBLIC_ENABLE_APPLE_SIGN_IN === 'true',
  contactEmail: 'hello@homlume.com',
};
