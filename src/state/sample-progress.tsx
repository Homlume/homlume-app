/**
 * SAMPLE progress, kept in memory only. Nothing is saved: closing the app
 * resets it. Accounts and saved progress come in build step 4.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { lessons } from '@/data/lessons';

export const journeyStages = ['New to Canada', 'Renting now', 'Saving to buy', 'Already own'] as const;
export type JourneyStage = (typeof journeyStages)[number];

type SampleState = {
  name: string;
  stage: JourneyStage;
  province: string;
  doneIds: number[];
  savedIds: number[];
  setProfile: (p: { name?: string; stage?: JourneyStage; province?: string }) => void;
  markDone: (id: number) => void;
  toggleSaved: (id: number) => void;
};

const Ctx = createContext<SampleState | null>(null);

export function SampleProgressProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState('Amira Khan');
  const [stage, setStage] = useState<JourneyStage>('New to Canada');
  const [province, setProvince] = useState('Saskatchewan');
  const [doneIds, setDoneIds] = useState<number[]>([1, 2]);
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const value = useMemo<SampleState>(
    () => ({
      name,
      stage,
      province,
      doneIds,
      savedIds,
      setProfile: (p) => {
        if (p.name !== undefined) setName(p.name);
        if (p.stage) setStage(p.stage);
        if (p.province) setProvince(p.province);
      },
      markDone: (id) => setDoneIds((ids) => (ids.includes(id) ? ids : [...ids, id])),
      toggleSaved: (id) =>
        setSavedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id])),
    }),
    [name, stage, province, doneIds, savedIds],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSampleProgress() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useSampleProgress must be used inside SampleProgressProvider');
  const { doneIds } = ctx;
  const current = lessons.find((l) => !doneIds.includes(l.id));
  const minutesLeft = lessons.filter((l) => !doneIds.includes(l.id)).reduce((s, l) => s + l.minutes, 0);
  const firstName = ctx.name.trim().split(/\s+/)[0] || 'there';
  const initials =
    ctx.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join('') || 'H';
  return {
    ...ctx,
    current,
    total: lessons.length,
    doneCount: doneIds.length,
    minutesLeft,
    firstName,
    initials,
  };
}
