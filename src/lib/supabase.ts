/**
 * Supabase client (accounts and saved progress).
 * Setup follows Supabase's Expo quickstart: the login session is kept on the
 * phone with expo-sqlite's localStorage.
 */
import 'react-native-url-polyfill/auto';
import 'expo-sqlite/localStorage/install';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

import { config } from '@/lib/config';

export const supabase: SupabaseClient | null = config.accountsEnabled
  ? createClient(config.supabaseUrl, config.supabaseKey, {
      auth: {
        storage: localStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
        flowType: 'pkce',
      },
    })
  : null;

// Only refresh the login token while the app is open, as Supabase recommends.
if (supabase && Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
