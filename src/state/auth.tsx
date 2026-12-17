/**
 * Accounts: email and password, plus Google and Apple when they are switched on.
 * When Supabase is not set up (no .env), the app runs in demo mode and every
 * function here does nothing.
 */
import type { Session } from '@supabase/supabase-js';
import * as AppleAuthentication from 'expo-apple-authentication';
import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';

import { config } from '@/lib/config';
import { supabase } from '@/lib/supabase';

WebBrowser.maybeCompleteAuthSession(); // needed on web only

export type SignUpDetails = {
  fullName: string;
  email: string;
  password: string;
  journeyStage: string;
  province: string;
};

type Result = { error?: string; needsEmailConfirmation?: boolean };

type AuthState = {
  accountsEnabled: boolean;
  loading: boolean;
  session: Session | null;
  signUp: (d: SignUpDetails) => Promise<Result>;
  signIn: (email: string, password: string) => Promise<Result>;
  sendPasswordReset: (email: string) => Promise<Result>;
  updatePassword: (password: string) => Promise<Result>;
  signInWithGoogle: () => Promise<Result>;
  signInWithApple: () => Promise<Result>;
  completeFromLink: (url: string) => Promise<Result>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<Result>;
};

const Ctx = createContext<AuthState | null>(null);

/** Where Supabase sends people back after Google, Apple or an email link. */
export const redirectTo = (path = 'auth-callback') => makeRedirectUri({ scheme: 'homlume', path });

const friendly = (message: string) => {
  if (/invalid login credentials/i.test(message)) return 'That email and password do not match.';
  if (/already registered/i.test(message))
    return 'An account with this email already exists. Try logging in.';
  if (/email not confirmed/i.test(message))
    return 'Please confirm your email first. Check your inbox for our link.';
  if (/password/i.test(message) && /least/i.test(message))
    return 'Please use a password with at least 8 characters.';
  return 'Something went wrong. Please try again.';
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(config.accountsEnabled);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo<AuthState>(() => {
    const sb = supabase;
    const off = async (): Promise<Result> => ({ error: 'Accounts are not set up yet.' });

    return {
      accountsEnabled: config.accountsEnabled,
      loading,
      session,

      signUp: !sb
        ? off
        : async (d) => {
            const { data, error } = await sb.auth.signUp({
              email: d.email.trim(),
              password: d.password,
              options: {
                emailRedirectTo: redirectTo(),
                // Saved into the profile by the database (see supabase/migrations).
                data: {
                  full_name: d.fullName.trim(),
                  journey_stage: d.journeyStage,
                  province: d.province,
                  terms_accepted: 'true',
                },
              },
            });
            if (error) return { error: friendly(error.message) };
            return { needsEmailConfirmation: !data.session };
          },

      signIn: !sb
        ? off
        : async (email, password) => {
            const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
            return error ? { error: friendly(error.message) } : {};
          },

      sendPasswordReset: !sb
        ? off
        : async (email) => {
            const { error } = await sb.auth.resetPasswordForEmail(email.trim(), {
              redirectTo: redirectTo('reset-password'),
            });
            return error ? { error: friendly(error.message) } : {};
          },

      updatePassword: !sb
        ? off
        : async (password) => {
            const { error } = await sb.auth.updateUser({ password });
            return error ? { error: friendly(error.message) } : {};
          },

      // Google: opens Google's sign-in page in a secure browser, then comes back to the app.
      signInWithGoogle: !sb
        ? off
        : async () => {
            const back = redirectTo();
            const { data, error } = await sb.auth.signInWithOAuth({
              provider: 'google',
              options: { redirectTo: back, skipBrowserRedirect: true },
            });
            if (error || !data.url) return { error: friendly(error?.message ?? '') };
            const res = await WebBrowser.openAuthSessionAsync(data.url, back);
            if (res.type !== 'success') return {};
            return completeFromLinkWith(res.url);
          },

      // Apple: uses the built-in Apple sheet on iPhone; the web page elsewhere.
      signInWithApple: !sb
        ? off
        : async () => {
            if (Platform.OS === 'ios') {
              try {
                const cred = await AppleAuthentication.signInAsync({
                  requestedScopes: [
                    AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                    AppleAuthentication.AppleAuthenticationScope.EMAIL,
                  ],
                });
                if (!cred.identityToken) return { error: 'Apple did not return a sign-in token.' };
                const { error } = await sb.auth.signInWithIdToken({
                  provider: 'apple',
                  token: cred.identityToken,
                });
                if (error) return { error: friendly(error.message) };
                // Apple only shares the name the first time, so save it now.
                const name = [cred.fullName?.givenName, cred.fullName?.familyName]
                  .filter(Boolean)
                  .join(' ');
                if (name) await sb.auth.updateUser({ data: { full_name: name } });
                return {};
              } catch (e) {
                if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return {};
                return { error: 'Apple sign-in did not work. Please try again.' };
              }
            }
            const back = redirectTo();
            const { data, error } = await sb.auth.signInWithOAuth({
              provider: 'apple',
              options: { redirectTo: back, skipBrowserRedirect: true },
            });
            if (error || !data.url) return { error: friendly(error?.message ?? '') };
            const res = await WebBrowser.openAuthSessionAsync(data.url, back);
            if (res.type !== 'success') return {};
            return completeFromLinkWith(res.url);
          },

      completeFromLink: !sb ? off : completeFromLinkWith,

      signOut: async () => {
        await sb?.auth.signOut();
      },

      deleteAccount: !sb
        ? off
        : async () => {
            const { error } = await sb.functions.invoke('delete-account', { method: 'POST' });
            if (error)
              return {
                error: 'We could not delete your account. Please email ' + config.contactEmail,
              };
            await sb.auth.signOut();
            return {};
          },
    };
  }, [loading, session]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Finishes a sign-in from a link (Google, Apple on Android, or an email link). */
async function completeFromLinkWith(url: string): Promise<Result> {
  if (!supabase) return {};
  const parsed = new URL(url);
  const params = new URLSearchParams(parsed.search);
  // Some links put the values after "#" instead of "?".
  new URLSearchParams(parsed.hash.replace(/^#/, '')).forEach((v, k) => params.set(k, v));
  if (params.get('error_description'))
    return { error: params.get('error_description') ?? undefined };
  const code = params.get('code');
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    return error ? { error: friendly(error.message) } : {};
  }
  const access_token = params.get('access_token');
  const refresh_token = params.get('refresh_token');
  if (access_token && refresh_token) {
    const { error } = await supabase.auth.setSession({ access_token, refresh_token });
    return error ? { error: friendly(error.message) } : {};
  }
  return {};
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
