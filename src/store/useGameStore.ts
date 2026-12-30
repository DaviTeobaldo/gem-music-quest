import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BADGES } from '../content/badges';
import { audio } from '../services/audioEngine';
import type { Page, Progress, Settings } from '../types/game';

const DAY = 86_400_000;
const INTERVALS = [0, 1, 3, 7, 14]; // dias por caixa de Leitner
const dayKey = (t: number) => new Date(t).toLocaleDateString('sv-SE');

export const levelFromXp = (xp: number) => Math.floor(xp / 100) + 1;

const initial: Progress = { xp: 0, streak: 0, lastDay: null, stars: {}, attempts: [], cards: [], badges: [] };

const withBadges = (p: Progress): Progress => ({
  ...p,
  badges: BADGES.filter((b) => p.badges.includes(b.id) || b.earned(p)).map((b) => b.id),
});

interface GameState extends Progress {
  page: Page;
  player: { name: string; instrument: string } | null;
  setPlayer: (player: GameState['player']) => void;
  lessonId: string | null;
  settings: Settings;
  go: (page: Page) => void;
  openLesson: (id: string) => void;
  answer: (lessonId: string, exerciseId: string, correct: boolean) => void;
  completeLesson: (lessonId: string, accuracy: number) => void;
  addCard: (front: string, back: string, custom?: boolean) => void;
  reviewCard: (id: string, remembered: boolean) => void;
  setSettings: (patch: Partial<Settings>) => void;
  reset: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...initial,
      page: 'title',
      lessonId: null,
      player: null,
      setPlayer: (player) => set({ player, page: 'title' }),
      settings: { sfx: true, voiceURI: null, rate: 1, bpm: 80 },

      go: (page) => set({ page }),
      openLesson: (lessonId) => set({ lessonId, page: 'lesson' }),

      answer: (lessonId, exerciseId, correct) =>
        set((s) => {
          const now = Date.now();
          const today = dayKey(now);
          const streak =
            s.lastDay === today ? s.streak : s.lastDay === dayKey(now - DAY) ? s.streak + 1 : 1;
          const xp = s.xp + (correct ? 10 : 0);
          if (levelFromXp(xp) > levelFromXp(s.xp)) audio.sfx('levelUp');
          else audio.sfx(correct ? 'correct' : 'wrong');
          const attempts = [...s.attempts, { lessonId, exerciseId, correct, at: now }].slice(-500);
          return withBadges({ ...s, xp, streak, lastDay: today, attempts });
        }),

      completeLesson: (lessonId, accuracy) =>
        set((s) => {
          const earned = accuracy >= 0.9 ? 3 : accuracy >= 0.7 ? 2 : 1;
          const stars = { ...s.stars, [lessonId]: Math.max(earned, s.stars[lessonId] ?? 0) };
          return withBadges({ ...s, stars });
        }),

      addCard: (front, back, custom) =>
        set((s) => {
          if (s.cards.some((c) => c.front === front)) return s;
          const card = { id: crypto.randomUUID(), front, back, custom, box: 0, due: Date.now() };
          return withBadges({ ...s, cards: [...s.cards, card] });
        }),

      reviewCard: (id, remembered) =>
        set((s) => ({
          cards: s.cards.map((c) => {
            if (c.id !== id) return c;
            const box = remembered ? Math.min(c.box + 1, INTERVALS.length - 1) : 0;
            return { ...c, box, due: Date.now() + INTERVALS[box] * DAY };
          }),
        })),

      setSettings: (patch) =>
        set((s) => {
          const settings = { ...s.settings, ...patch };
          audio.setSfxEnabled(settings.sfx);
          return { settings };
        }),

      reset: () => set({ ...initial, page: 'title', lessonId: null, player: null }),
    }),
    {
      name: 'gem-music-quest',
      version: 1,
      partialize: ({ page: _page, ...rest }) => rest,
      onRehydrateStorage: () => (state) => audio.setSfxEnabled(state?.settings.sfx ?? true),
    },
  ),
);

/** Sequência vigente: zera se não houve estudo hoje nem ontem. */
export const currentStreak = (p: Pick<Progress, 'streak' | 'lastDay'>) =>
  p.lastDay === dayKey(Date.now()) || p.lastDay === dayKey(Date.now() - DAY) ? p.streak : 0;
