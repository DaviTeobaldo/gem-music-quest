import { useState } from 'react';
import { AddCard } from '../components/modals/AddCard';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelCard } from '../components/ui/PixelCard';
import { useGameStore } from '../store/useGameStore';

export function Decks() {
  const { cards, reviewCard } = useGameStore();
  const [flipped, setFlipped] = useState(false);
  const [adding, setAdding] = useState(false);
  const due = cards.filter((c) => c.due <= Date.now());
  const card = due[0];
  const grade = (remembered: boolean) => {
    reviewCard(card.id, remembered);
    setFlipped(false);
  };

  return (
    <div className="space-y-5 text-center">
      <h1 className="text-sm">BARALHOS</h1>
      <p>{cards.length} cartas · {due.length} para revisar agora</p>
      {card ? (
        <PixelCard gold className="space-y-4">
          <p className="font-bold">{card.front}</p>
          {flipped ? (
            <>
              <p className="text-mint">{card.back}</p>
              <div className="flex justify-center gap-3">
                <PixelButton className="is-correct" onClick={() => grade(true)}>LEMBREI</PixelButton>
                <PixelButton className="is-wrong" onClick={() => grade(false)}>ERREI</PixelButton>
              </div>
            </>
          ) : (
            <PixelButton gold onClick={() => setFlipped(true)}>VIRAR</PixelButton>
          )}
        </PixelCard>
      ) : (
        <p>{cards.length ? 'Revisão em dia.' : 'Adicione cartas nas aulas com + CARTA ou crie a sua.'}</p>
      )}
      <PixelButton onClick={() => setAdding(true)}>+ CRIAR CARTA</PixelButton>
      {adding && <AddCard onClose={() => setAdding(false)} />}
    </div>
  );
}
