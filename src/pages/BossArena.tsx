import { useState } from 'react';
import { ExerciseCard } from '../components/exercises/ExerciseCard';
import { shuffle } from '../components/exercises/shared';
import { Sprite } from '../components/pixel/Sprite';
import { PixelButton } from '../components/ui/PixelButton';
import { ProgressBar } from '../components/ui/ProgressBar';
import { LESSONS } from '../content/lessons';
import { useGameStore } from '../store/useGameStore';

const BOSS_HP = 8;
const LIVES = 3;
const draw = () =>
  shuffle(LESSONS.flatMap((lesson) => lesson.exercises.map((exercise) => ({ lesson, exercise })))).slice(0, 10);

function Battle({ onRestart }: { onRestart: () => void }) {
  const { answer, go } = useGameStore();
  const [questions] = useState(draw);
  const [turn, setTurn] = useState(0);
  const [score, setScore] = useState({ hits: 0, misses: 0 });
  const [over, setOver] = useState(false);
  const { lesson, exercise } = questions[turn];
  const won = score.hits >= BOSS_HP;

  return (
    <div className="space-y-5">
      <h1 className="text-center text-sm text-gold-light">CHEFÃO FINAL · MISTO</h1>
      <div className="flex justify-center"><Sprite name="slime" animated size={120} /></div>
      <ProgressBar value={BOSS_HP - score.hits} max={BOSS_HP} label="Vida do chefão" />
      <p className="text-center text-danger">Vidas: {'♥'.repeat(LIVES - score.misses)}</p>
      {over ? (
        <div className="space-y-4 text-center">
          <p className={`font-pixel text-xs ${won ? 'text-mint' : 'text-danger'}`}>{won ? 'VITÓRIA!' : 'DERROTA!'}</p>
          <div className="flex justify-center gap-3">
            <PixelButton gold onClick={onRestart}>JOGAR DE NOVO</PixelButton>
            <PixelButton onClick={() => go('map')}>MUNDO</PixelButton>
          </div>
        </div>
      ) : (
        <ExerciseCard
          key={`${lesson.id}-${exercise.id}`} exercise={exercise}
          onResult={(ok) => {
            setScore((s) => (ok ? { ...s, hits: s.hits + 1 } : { ...s, misses: s.misses + 1 }));
            answer(lesson.id, exercise.id, ok);
          }}
          onContinue={() => (won || score.misses >= LIVES ? setOver(true) : setTurn(turn + 1))}
        />
      )}
    </div>
  );
}

export function BossArena() {
  const [round, setRound] = useState(0);
  return <Battle key={round} onRestart={() => setRound(round + 1)} />;
}
