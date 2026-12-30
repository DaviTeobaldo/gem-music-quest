import { useState } from 'react';
import { useKey } from '../../hooks/useKey';
import type { Exercise } from '../../types/game';
import { PixelButton } from '../ui/PixelButton';
import { PixelCard } from '../ui/PixelCard';
import { DurationExercise } from './Duration';
import { Ear } from './Ear';
import { Match } from './Match';
import { Ordering } from './Ordering';
import { Quiz } from './Quiz';
import { ScoreId } from './ScoreId';

interface Props {
  exercise: Exercise; // o componente pai deve usar key={exercise.id}
  onResult: (correct: boolean) => void;
  onContinue: () => void;
}

export function ExerciseCard({ exercise, onResult, onContinue }: Props) {
  const [result, setResult] = useState<boolean | null>(null);
  const done = result !== null;
  const finish = (correct: boolean) => {
    setResult(correct);
    onResult(correct);
  };
  useKey(['Enter'], onContinue, done);

  const render = () => {
    const common = { done, onResult: finish };
    switch (exercise.kind) {
      case 'quiz': return <Quiz exercise={exercise} {...common} />;
      case 'match': return <Match exercise={exercise} {...common} />;
      case 'scoreId': return <ScoreId exercise={exercise} {...common} />;
      case 'ordering': return <Ordering exercise={exercise} {...common} />;
      case 'duration': return <DurationExercise exercise={exercise} {...common} />;
      case 'ear': return <Ear exercise={exercise} {...common} />;
    }
  };

  return (
    <PixelCard gold className="space-y-4">
      <p className="font-bold">{exercise.prompt}</p>
      {render()}
      {done && (
        <div className="space-y-3" aria-live="polite">
          <p className={`font-pixel text-[10px] ${result ? 'text-mint' : 'text-danger'}`}>{result ? 'ACERTO!' : 'ERRO!'}</p>
          <p>{exercise.explanation}</p>
          <PixelButton gold autoFocus onClick={onContinue}>▶ AVANÇAR</PixelButton>
        </div>
      )}
    </PixelCard>
  );
}
