import type { AudioExample, ScoreSpec } from './music';

export type Page = 'title' | 'map' | 'lesson' | 'boss' | 'metronome' | 'decks' | 'badges' | 'report';

interface BaseExercise {
  id: string;
  prompt: string;
  explanation: string;
}

export type Exercise = BaseExercise &
  (
    | { kind: 'quiz'; options: string[]; answer: number }
    | { kind: 'match'; pairs: { symbol: string; definition: string }[] }
    | { kind: 'scoreId'; score: ScoreSpec; options: string[]; answer: number }
    | { kind: 'ordering'; items: string[] } // armazenados na ordem correta
    | { kind: 'duration'; question: ScoreSpec; answer: number; unit: string }
    | { kind: 'ear'; audio: AudioExample[]; options: string[]; answer: number }
  );

export interface Dialog {
  text: string;
  score?: ScoreSpec;
  audio?: AudioExample;
  diagram?: 'solfejo4';
}

export interface Lesson {
  id: string;
  unit: 1 | 2 | 3;
  msaSection: string;
  title: string;
  subject: string;
  dialogs: Dialog[];
  exercises: Exercise[];
  card: { front: string; back: string };
}

export interface Card {
  id: string;
  front: string;
  back: string;
  box: number; // sistema de Leitner: 0 a 4
  due: number;
  custom?: boolean;
}

export interface Attempt {
  lessonId: string;
  exerciseId: string;
  correct: boolean;
  at: number;
}

export interface Settings {
  sfx: boolean;
  voiceURI: string | null;
  rate: 1 | 1.25 | 1.5;
  bpm: number;
}

export interface Progress {
  xp: number;
  streak: number;
  lastDay: string | null;
  stars: Record<string, number>;
  attempts: Attempt[];
  cards: Card[];
  badges: string[];
}
