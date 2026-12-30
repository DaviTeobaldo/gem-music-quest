import { useState } from 'react';
import { PixelButton } from '../ui/PixelButton';
import { shuffle, type Props } from './shared';

export function Match({ exercise, done, onResult }: Props<'match'>) {
  const [definitions] = useState(() => shuffle(exercise.pairs.map((p) => p.definition)));
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [errors, setErrors] = useState(0);

  const pick = (definition: string) => {
    const pair = exercise.pairs.find((p) => p.symbol === selected);
    if (!pair) return;
    setSelected(null);
    if (pair.definition !== definition) return setErrors(errors + 1);
    const next = [...matched, pair.symbol];
    setMatched(next);
    if (next.length === exercise.pairs.length) onResult(errors === 0);
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="grid content-start gap-3">
          {exercise.pairs.map(({ symbol }) => (
            <PixelButton
              key={symbol} aria-pressed={selected === symbol} disabled={done || matched.includes(symbol)}
              className={matched.includes(symbol) ? 'is-correct' : selected === symbol ? '!border-gold-light' : ''}
              onClick={() => setSelected(symbol)}
            >
              {symbol}
            </PixelButton>
          ))}
        </div>
        <div className="grid content-start gap-3">
          {definitions.map((definition) => {
            const solved = exercise.pairs.some((p) => p.definition === definition && matched.includes(p.symbol));
            return (
              <PixelButton
                key={definition} disabled={done || solved || !selected}
                className={`!font-mono !text-xs ${solved ? 'is-correct' : ''}`} onClick={() => pick(definition)}
              >
                {definition}
              </PixelButton>
            );
          })}
        </div>
      </div>
      <p className="text-xs" aria-live="polite">Erros: {errors}</p>
    </div>
  );
}
