import { useEffect, useRef, useState } from 'react';
import { BeatIndicator } from '../components/music/BeatIndicator';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelCard } from '../components/ui/PixelCard';
import { audio, clampBpm, MAX_BPM, MIN_BPM, tapTempo } from '../services/audioEngine';
import { useGameStore } from '../store/useGameStore';

export function MetronomeLab() {
  const { settings, setSettings } = useGameStore();
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState<number | null>(null);
  const taps = useRef<number[]>([]);
  const { bpm } = settings;
  const change = (value: number) => setSettings({ bpm: clampBpm(value) });

  useEffect(() => {
    if (!running) return;
    const stop = audio.startMetronome(bpm, setBeat);
    return () => { stop(); setBeat(null); };
  }, [running, bpm]);

  const tap = () => {
    const now = performance.now();
    const last = taps.current[taps.current.length - 1];
    taps.current = last && now - last < 2000 ? [...taps.current, now] : [now];
    const result = tapTempo(taps.current);
    if (result) change(result);
  };

  return (
    <PixelCard className="space-y-6 text-center">
      <h1 className="text-sm">METRÔNOMO LAB</h1>
      <p className="font-pixel text-2xl text-gold-light">{bpm} BPM</p>
      <BeatIndicator beat={beat} />
      <input type="range" aria-label="BPM" min={MIN_BPM} max={MAX_BPM} value={bpm} onChange={(e) => change(Number(e.target.value))} className="w-full accent-yellow-500" />
      <div className="flex flex-wrap justify-center gap-3">
        <PixelButton onClick={() => change(bpm - 1)}>-1</PixelButton>
        <PixelButton gold onClick={() => setRunning(!running)}>{running ? 'PARAR' : '▶ INICIAR'}</PixelButton>
        <PixelButton onClick={() => change(bpm + 1)}>+1</PixelButton>
        <PixelButton onClick={tap}>TAP TEMPO</PixelButton>
      </div>
    </PixelCard>
  );
}
