import { useState } from 'react';
import { useKey } from '../../hooks/useKey';
import type { Exercise } from '../../types/game';
import { PixelButton } from '../ui/PixelButton';

export interface Props<K extends Exercise['kind']> {
  exercise: Extract<Exercise, { kind: K }>;
  done: boolean;
  onResult: (correct: boolean) => void;
}

export function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  // evita apresentar a sequência já resolvida
  return out.length > 1 && out.every((v, i) => v === items[i]) ? [...out.slice(1), out[0]] : out;
}

interface OptionsProps {
  options: string[];
  answer: number;
  done: boolean;
  onResult: (correct: boolean) => void;
}

export function Options({ options, answer, done, onResult }: OptionsProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const choose = (i: number) => {
    if (done || i >= options.length) return;
    setChosen(i);
    onResult(i === answer);
  };
  useKey(['1', '2', '3'], (k) => choose(Number(k) - 1), !done);

  return (
    <div className="grid gap-3">
      {options.map((option, i) => (
        <PixelButton
          key={option} disabled={done} onClick={() => choose(i)}
          className={`!justify-start !font-mono !text-sm text-left ${
            done && i === answer ? 'is-correct !opacity-100' : done && i === chosen ? 'is-wrong' : ''
          }`}
        >
          {i + 1}. {option}
        </PixelButton>
      ))}
    </div>
  );
}
