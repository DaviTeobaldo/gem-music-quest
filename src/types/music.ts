export type Clef = 'treble' | 'alto' | 'bass'; // Sol (2ª), Dó (3ª), Fá (4ª)
export type Duration = 'w' | 'h' | 'q' | '8' | '16'; // o MSA não aborda fusa e semifusa
export type Barline = 'single' | 'double' | 'end';

export interface NoteEvent {
  key: string; // formato VexFlow, ex.: "c/4", "f#/3"
  duration: Duration;
  rest?: boolean;
}

export interface ScoreSpec {
  clef: Clef;
  timeSignature?: '4/4';
  measures: NoteEvent[][];
  barline?: Barline;
}

export interface AudioExample {
  events: NoteEvent[];
  bpm: number;
  timbre?: OscillatorType;
  volume?: number; // 0 a 1
}

/** Valor de cada figura em tempos, no compasso 4/4. */
export const BEATS: Record<Duration, number> = { w: 4, h: 2, q: 1, '8': 0.5, '16': 0.25 };
