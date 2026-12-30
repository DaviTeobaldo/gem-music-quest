import { useState } from 'react';
import { PixelButton } from '../ui/PixelButton';
import { shuffle, type Props } from './shared';

export function Ordering({ exercise, done, onResult }: Props<'ordering'>) {
  const [items] = useState(() => shuffle(exercise.items));
  const [order, setOrder] = useState<string[]>([]);

  return (
    <div className="space-y-4">
      <ol className="flex min-h-14 flex-wrap gap-3 border-2 border-dashed border-white p-2">
        {order.map((item, i) => (
          <li key={item}>
            <PixelButton disabled={done} onClick={() => setOrder(order.filter((o) => o !== item))}>
              {i + 1}. {item}
            </PixelButton>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-3">
        {items.filter((item) => !order.includes(item)).map((item) => (
          <PixelButton key={item} onClick={() => setOrder([...order, item])}>{item}</PixelButton>
        ))}
      </div>
      <PixelButton
        gold disabled={done || order.length !== items.length}
        onClick={() => onResult(order.every((item, i) => item === exercise.items[i]))}
      >
        CONFIRMAR
      </PixelButton>
    </div>
  );
}
