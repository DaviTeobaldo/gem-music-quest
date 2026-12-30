import { Sprite } from '../components/pixel/Sprite';
import { PixelButton } from '../components/ui/PixelButton';
import { LESSONS } from '../content/lessons';
import { useKey } from '../hooks/useKey';
import { useGameStore } from '../store/useGameStore';

export function TitleScreen() {
  const { stars, go, openLesson, player, setPlayer } = useGameStore();
  const index = Math.max(0, LESSONS.findIndex((l) => !stars[l.id]));
  const resume = () => openLesson(LESSONS[index].id);
  useKey(['Enter'], resume);

  return (
    <div className="grid min-h-[80vh] place-content-center justify-items-center gap-6 text-center">
      <h1 className="logo-gradient text-2xl sm:text-4xl">GEM MUSIC QUEST</h1>
      <p className="font-pixel text-[10px] text-cyan">MSA · 1º PERÍODO</p>
      <p className="text-gold-light">{player?.name}, aprendiz de {player?.instrument}</p>
      <div className="flex gap-10">
        <Sprite name="student" animated size={96} />
        <Sprite name="slime" animated size={96} />
      </div>
      <PixelButton gold onClick={resume}>▶ CONTINUAR · Aula {index + 1}</PixelButton>
      <PixelButton onClick={() => go('map')}>INÍCIO</PixelButton>
      <p className="font-pixel text-[9px]">pressione ENTER</p>
      <button type="button" className="text-xs text-cyan underline" onClick={() => setPlayer(null)}>trocar personagem</button>
    </div>
  );
}
