import type { AudioExample, Clef, Duration, NoteEvent, ScoreSpec } from '../types/music';

export const note = (key: string, duration: Duration = 'q'): NoteEvent => ({ key, duration });

export const staff = (clef: Clef, ...events: NoteEvent[]): ScoreSpec => ({ clef, measures: [events] });

export const sound = (keys: string[], extra: Partial<AudioExample> = {}, duration: Duration = 'q'): AudioExample => ({
  bpm: 90,
  events: keys.map((k) => note(k, duration)),
  ...extra,
});

export const SCALE = ['c/4', 'd/4', 'e/4', 'f/4', 'g/4', 'a/4', 'b/4'];
