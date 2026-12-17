/**
 * Your profile and lesson progress.
 * - Signed in: loaded from and saved to Supabase (your own rows only).
 * - Demo mode (accounts not set up): sample data kept in memory, reset when the app closes.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { lessons } from '@/data/lessons';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/state/auth';

export const journeyStages = [
  'New to Canada',
  'Renting now',
  'Saving to buy',
  'Already own',
] as const;
export type JourneyStage = (typeof journeyStages)[number];

export const provinces = [
  'Alberta',
  'British Columbia',
  'Manitoba',
  'New Brunswick',
  'Newfoundland and Labrador',
  'Northwest Territories',
  'Nova Scotia',
  'Nunavut',
  'Ontario',
  'Prince Edward Island',
  'Quebec',
  'Saskatchewan',
  'Yukon',
];

type Profile = { name: string; stage: JourneyStage; province: string };
type ProfileUpdate = { name?: string; stage?: JourneyStage; province?: string };

type ProgressState = Profile & {
  isDemo: boolean;
  email: string | null;
  doneIds: number[];
  savedIds: number[];
  /** Ticked items on the buying checklist (ids from src/data/checklist.ts). */
  checkedIds: string[];
  toggleChecked: (itemId: string) => Promise<void>;
  setProfile: (p: ProfileUpdate) => Promise<void>;
  markDone: (id: number) => Promise<void>;
  toggleSaved: (id: number) => Promise<void>;
  exportData: () => Promise<string>;
};

const Ctx = createContext<ProgressState | null>(null);

const demoProfile: Profile = {
  name: 'Amira Khan',
  stage: 'New to Canada',
  province: 'Saskatchewan',
};
// Demo mode starts like a brand-new person: nothing done yet.
const demoDone: number[] = [];
const demoChecked: string[] = [];
const emptyProfile: Profile = { name: '', stage: 'New to Canada', province: 'Saskatchewan' };

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth();
  const userId = session?.user.id ?? null;
  const isDemo = !supabase || !userId;

  const [profile, setProfileState] = useState<Profile>(demoProfile);
  const [doneIds, setDoneIds] = useState<number[]>(demoDone);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [checkedIds, setCheckedIds] = useState<string[]>(demoChecked);

  // Load the signed-in person's data; go back to sample data when signed out.
  useEffect(() => {
    if (!supabase || !userId) {
      setProfileState(demoProfile);
      setDoneIds(demoDone);
      setSavedIds([]);
      setCheckedIds(demoChecked);
      return;
    }
    setProfileState(emptyProfile);
    setDoneIds([]);
    setSavedIds([]);
    setCheckedIds([]);
    let cancelled = false;
    (async () => {
      const [{ data: p }, { data: rows }, { data: ticks }] = await Promise.all([
        supabase
          .from('profiles')
          .select('full_name, journey_stage, province')
          .eq('id', userId)
          .maybeSingle(),
        supabase.from('lesson_progress').select('lesson_id, done_at, saved').eq('user_id', userId),
        supabase.from('checklist_progress').select('item_id').eq('user_id', userId),
      ]);
      if (cancelled) return;
      if (p) {
        setProfileState({
          name: p.full_name ?? '',
          stage: (journeyStages as readonly string[]).includes(p.journey_stage)
            ? (p.journey_stage as JourneyStage)
            : 'New to Canada',
          province: p.province ?? 'Saskatchewan',
        });
      }
      setDoneIds((rows ?? []).filter((r) => r.done_at).map((r) => r.lesson_id));
      setSavedIds((rows ?? []).filter((r) => r.saved).map((r) => r.lesson_id));
      setCheckedIds((ticks ?? []).map((r) => r.item_id));
    })();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const setProfile = useCallback(
    async (u: ProfileUpdate) => {
      setProfileState((p) => ({
        ...p,
        ...Object.fromEntries(Object.entries(u).filter(([, v]) => v !== undefined)),
      }));
      if (!supabase || !userId) return;
      await supabase
        .from('profiles')
        .update({
          ...(u.name !== undefined && { full_name: u.name.trim() }),
          ...(u.stage && { journey_stage: u.stage }),
          ...(u.province && { province: u.province }),
        })
        .eq('id', userId);
    },
    [userId],
  );

  const markDone = useCallback(
    async (id: number) => {
      setDoneIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
      if (!supabase || !userId) return;
      await supabase
        .from('lesson_progress')
        .upsert(
          { user_id: userId, lesson_id: id, done_at: new Date().toISOString() },
          { onConflict: 'user_id,lesson_id' },
        );
    },
    [userId],
  );

  const toggleSaved = useCallback(
    async (id: number) => {
      const saved = !savedIds.includes(id);
      setSavedIds((ids) => (saved ? [...ids, id] : ids.filter((x) => x !== id)));
      if (!supabase || !userId) return;
      await supabase
        .from('lesson_progress')
        .upsert({ user_id: userId, lesson_id: id, saved }, { onConflict: 'user_id,lesson_id' });
    },
    [userId, savedIds],
  );

  const toggleChecked = useCallback(
    async (itemId: string) => {
      const checked = !checkedIds.includes(itemId);
      setCheckedIds((ids) => (checked ? [...ids, itemId] : ids.filter((x) => x !== itemId)));
      if (!supabase || !userId) return;
      if (checked) {
        await supabase
          .from('checklist_progress')
          .upsert({ user_id: userId, item_id: itemId }, { onConflict: 'user_id,item_id' });
      } else {
        await supabase
          .from('checklist_progress')
          .delete()
          .eq('user_id', userId)
          .eq('item_id', itemId);
      }
    },
    [userId, checkedIds],
  );

  /** Everything we store about you, as readable JSON (for "Download my data"). */
  const exportData = useCallback(async () => {
    if (!supabase || !userId) {
      return JSON.stringify({ note: 'Demo mode: nothing is stored.' }, null, 2);
    }
    const [{ data: p }, { data: rows }, { data: ticks }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
      supabase
        .from('lesson_progress')
        .select('lesson_id, done_at, saved, updated_at')
        .eq('user_id', userId),
      supabase.from('checklist_progress').select('item_id, checked_at').eq('user_id', userId),
    ]);
    return JSON.stringify(
      {
        exported_at: new Date().toISOString(),
        account: {
          email: session?.user.email,
          created_at: session?.user.created_at,
          sign_in_methods: session?.user.app_metadata?.providers ?? [],
        },
        profile: p,
        lesson_progress: rows ?? [],
        checklist_progress: ticks ?? [],
      },
      null,
      2,
    );
  }, [userId, session]);

  const value = useMemo<ProgressState>(
    () => ({
      ...profile,
      isDemo,
      email: session?.user.email ?? null,
      doneIds,
      savedIds,
      checkedIds,
      toggleChecked,
      setProfile,
      markDone,
      toggleSaved,
      exportData,
    }),
    [
      profile,
      isDemo,
      session,
      doneIds,
      savedIds,
      checkedIds,
      toggleChecked,
      setProfile,
      markDone,
      toggleSaved,
      exportData,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  const { doneIds } = ctx;
  const current = lessons.find((l) => !doneIds.includes(l.id));
  const minutesLeft = lessons
    .filter((l) => !doneIds.includes(l.id))
    .reduce((s, l) => s + l.minutes, 0);
  const words = ctx.name.trim().split(/\s+/).filter(Boolean);
  return {
    ...ctx,
    current,
    total: lessons.length,
    doneCount: doneIds.length,
    minutesLeft,
    firstName: words[0] ?? 'there',
    initials:
      words
        .slice(0, 2)
        .map((w) => w[0]!.toUpperCase())
        .join('') || 'H',
  };
}
