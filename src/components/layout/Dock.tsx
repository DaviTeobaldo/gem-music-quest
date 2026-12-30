import { Map as MapIcon, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { tts } from '../../services/ttsService';
import { useGameStore } from '../../store/useGameStore';
import { useReaderStore } from '../../store/useReaderStore';
import { PixelButton } from '../ui/PixelButton';

const RATES = [1, 1.25, 1.5] as const;

export function Dock() {
  const { settings, setSettings, go } = useGameStore();
  const text = useReaderStore((s) => s.text);
  const [reading, setReading] = useState(false);
  const [voices, setVoices] = useState(tts.voices);

  useEffect(() => tts.subscribe(() => setVoices(tts.voices())), []);
  useEffect(() => {
    if (reading && text) tts.speak(text, { voiceURI: settings.voiceURI, rate: settings.rate });
    return () => tts.stop();
  }, [reading, text, settings.voiceURI, settings.rate]);

  const nextRate = RATES[(RATES.indexOf(settings.rate) + 1) % RATES.length];

  return (
    <div className="fixed bottom-3 right-3 z-20 flex max-w-[70vw] flex-wrap justify-end gap-2">
      {tts.supported && (
        <>
          <PixelButton gold={reading} aria-pressed={reading} onClick={() => setReading(!reading)}>LENDO</PixelButton>
          {reading && (
            <>
              <select
                aria-label="Voz" className="max-w-40 border-2 border-white bg-panel text-xs"
                value={settings.voiceURI ?? ''} onChange={(e) => setSettings({ voiceURI: e.target.value || null })}
              >
                <option value="">Voz padrão</option>
                {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
              </select>
              <PixelButton aria-label="Velocidade da leitura" onClick={() => setSettings({ rate: nextRate })}>{settings.rate}x</PixelButton>
            </>
          )}
          <PixelButton aria-label="Repetir leitura" onClick={() => tts.repeat()}><RotateCcw size={14} /></PixelButton>
        </>
      )}
      <PixelButton aria-label="Efeitos sonoros" aria-pressed={settings.sfx} onClick={() => setSettings({ sfx: !settings.sfx })}>
        {settings.sfx ? <Volume2 size={14} /> : <VolumeX size={14} />}
      </PixelButton>
      <PixelButton gold onClick={() => go('map')}><MapIcon size={14} />MUNDO</PixelButton>
    </div>
  );
}
