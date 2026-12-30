import { BEATS, type AudioExample } from '../types/music';

const SEMITONES: Record<string, number> = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
export const MIN_BPM = 40;
export const MAX_BPM = 208;
export const clampBpm = (bpm: number) => Math.min(MAX_BPM, Math.max(MIN_BPM, Math.round(bpm)));

export function keyToFrequency(key: string): number {
  const [name, octave] = key.split('/');
  const accidental = name.slice(1) === '#' ? 1 : name.slice(1) === 'b' ? -1 : 0;
  const midi = 12 * (Number(octave) + 1) + SEMITONES[name[0]] + accidental;
  return 440 * 2 ** ((midi - 69) / 12);
}

let ctx: AudioContext | null = null;
let sfxEnabled = true;

function context(): AudioContext {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, length: number, type: OscillatorType = 'square', volume = 0.15) {
  const c = context();
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.001), start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain).connect(c.destination);
  osc.start(start);
  osc.stop(start + length);
  return osc;
}

const SFX = { select: [660], correct: [523, 659, 784], wrong: [196, 147], levelUp: [523, 659, 784, 1047] };

export const audio = {
  setSfxEnabled(value: boolean) {
    sfxEnabled = value;
  },

  sfx(name: keyof typeof SFX) {
    if (!sfxEnabled) return;
    const now = context().currentTime;
    SFX[name].forEach((f, i) => tone(f, now + i * 0.09, 0.1, 'square', 0.06));
  },

  /** Toca um exemplo (mesmo com efeitos desligados) e devolve a função de parada. */
  play({ events, bpm, timbre = 'triangle', volume = 0.25 }: AudioExample): () => void {
    let time = context().currentTime + 0.05;
    const nodes: OscillatorNode[] = [];
    for (const e of events) {
      const length = (BEATS[e.duration] * 60) / bpm;
      if (!e.rest) nodes.push(tone(keyToFrequency(e.key), time, length * 0.92, timbre, volume));
      time += length;
    }
    return () => nodes.forEach((n) => n.stop());
  },

  /** Metrônomo em 4 tempos; agenda os cliques no relógio do áudio para evitar atraso. */
  startMetronome(bpm: number, onBeat: (beat: number) => void): () => void {
    const c = context();
    let next = c.currentTime + 0.1;
    let beat = 0;
    const pending = new Set<number>();
    const timer = window.setInterval(() => {
      while (next < c.currentTime + 0.1) {
        const current = beat;
        tone(current === 0 ? 1500 : 1000, next, 0.05, 'square', current === 0 ? 0.25 : 0.12);
        const id = window.setTimeout(() => {
          pending.delete(id);
          onBeat(current);
        }, Math.max(0, (next - c.currentTime) * 1000));
        pending.add(id);
        next += 60 / clampBpm(bpm);
        beat = (beat + 1) % 4;
      }
    }, 25);
    return () => {
      window.clearInterval(timer);
      pending.forEach((id) => window.clearTimeout(id));
    };
  },
};

/** Recebe os instantes dos toques (ms) e devolve o BPM, ou null se forem insuficientes. */
export function tapTempo(taps: number[]): number | null {
  const recent = taps.slice(-5);
  if (recent.length < 2) return null;
  const average = (recent[recent.length - 1] - recent[0]) / (recent.length - 1);
  return clampBpm(60_000 / average);
}
