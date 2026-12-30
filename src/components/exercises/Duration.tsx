import { useState } from 'react';
import { Score } from '../music/Score';
import type { Props } from './shared';

export function DurationExercise({ exercise, done, onResult }: Props<'duration'>) {
  const [value, setValue] = useState('');
  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!done && value) onResult(Number(value.replace(',', '.')) === exercise.answer);
      }}
    >
      <Score spec={exercise.question} label="Figuras da questão" />
      <label className="flex flex-wrap items-center gap-3">
        <input
          inputMode="decimal" value={value} disabled={done} onChange={(e) => setValue(e.target.value)}
          className="w-24 border-2 border-white bg-night p-2"
        />
        {exercise.unit}
      </label>
      <button type="submit" className="pixel-btn pixel-btn-gold" disabled={done || !value}>CONFIRMAR</button>
    </form>
  );
}
