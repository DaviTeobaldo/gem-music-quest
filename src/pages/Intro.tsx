import { useEffect, useState } from 'react';
import { Sprite, type SpriteName } from '../components/pixel/Sprite';
import { PixelButton } from '../components/ui/PixelButton';
import { INSTRUMENTS } from '../content/instruments';
import { useKey } from '../hooks/useKey';
import { audio } from '../services/audioEngine';
import { useGameStore } from '../store/useGameStore';

const SCENES: { sprite: SpriteName; who: string; text: string }[] = [
  { sprite: 'master', who: 'MESTRE', text: 'Há muito tempo, o Reino da Música vivia em harmonia...' },
  { sprite: 'slime', who: 'SLIME MUSICAL', text: 'Blub! Espalhei as notas pelas masmorras. Agora ninguém acha o compasso!' },
  { sprite: 'master', who: 'MESTRE', text: 'Precisamos de alguém disposto a estudar. Diga-me: quem é você?' },
];
const NOTES = Array.from({ length: 18 }, (_, i) => ({ left: (i * 53) % 100, delay: -(i * 0.7), speed: 6 + (i % 5), symbol: '♪♫♩♬'[i % 4] }));

export function Intro() {
  const setPlayer = useGameStore((s) => s.setPlayer);
  const [scene, setScene] = useState(0);
  const [chars, setChars] = useState(0);
  const [name, setName] = useState('');
  const [instrument, setInstrument] = useState('');
  const { sprite, who, text } = SCENES[scene];
  const typed = chars >= text.length;
  const asking = scene === SCENES.length - 1 && typed;

  useEffect(() => {
    if (typed) return;
    const id = window.setTimeout(() => setChars(chars + 1), 30);
    return () => window.clearTimeout(id);
  }, [chars, typed]);

  // primeiro toque completa a frase; o segundo avança
  const advance = () => {
    if (!typed) return setChars(text.length);
    if (scene < SCENES.length - 1) {
      setScene(scene + 1);
      setChars(0);
    }
  };
  useKey(['Enter', ' '], advance, !asking);

  return (
    <div className="relative grid min-h-[92vh] content-center gap-6">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
        {NOTES.map((n, i) => (
          <span key={i} className="falling-note" style={{ left: `${n.left}%`, animationDelay: `${n.delay}s`, animationDuration: `${n.speed}s` }}>{n.symbol}</span>
        ))}
      </div>
      <h1 className="logo-gradient title-drop text-center text-2xl sm:text-4xl">GEM MUSIC QUEST</h1>
      <div className="flex min-h-32 items-end justify-center gap-12">
        <div className="walk-in"><Sprite name="student" size={96} animated /></div>
        <div key={sprite} className="pop-in"><Sprite name={sprite} size={112} animated /></div>
      </div>
      <section className="pixel-card mx-auto w-full max-w-2xl space-y-3">
        <h2 className="text-[10px] text-arcane">{who}</h2>
        <p className="min-h-14" aria-label={text}>{text.slice(0, chars)}</p>
        {!asking && <PixelButton onClick={advance}>▶ {typed ? 'CONTINUAR' : 'PULAR TEXTO'}</PixelButton>}
      </section>
      {asking && (
        <form
          className="pixel-card-gold pop-in mx-auto w-full max-w-2xl space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !instrument) return;
            audio.sfx('levelUp');
            setPlayer({ name: name.trim(), instrument });
          }}
        >
          <label className="block">Seu nome
            <input autoFocus required maxLength={20} value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border-2 border-white bg-night p-2" />
          </label>
          <label className="block">Seu instrumento
            <select required value={instrument} onChange={(e) => setInstrument(e.target.value)} className="mt-1 w-full border-2 border-white bg-night p-2">
              <option value="">Escolha...</option>
              {Object.entries(INSTRUMENTS).map(([family, items]) => (
                <optgroup key={family} label={family}>
                  {items.map((i) => <option key={i}>{i}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <button type="submit" className="pixel-btn pixel-btn-gold w-full" disabled={!name.trim() || !instrument}>▶ COMEÇAR AVENTURA</button>
        </form>
      )}
    </div>
  );
}
