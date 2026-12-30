import { useState } from 'react';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelCard } from '../components/ui/PixelCard';
import { LESSONS } from '../content/lessons';
import { useGameStore } from '../store/useGameStore';

export function Report() {
  const { attempts, reset } = useGameStore();
  const [confirming, setConfirming] = useState(false);
  const hits = attempts.filter((a) => a.correct).length;
  const title = (id: string) => LESSONS.find((l) => l.id === id)?.title ?? id;

  return (
    <div className="space-y-5">
      <h1 className="text-sm">RELATÓRIO</h1>
      <p>{attempts.length} respostas · {hits} acertos · {attempts.length - hits} erros</p>
      <PixelCard className="space-y-2">
        <h2 className="text-[10px]">Por aula</h2>
        {LESSONS.map((l) => {
          const own = attempts.filter((a) => a.lessonId === l.id);
          if (!own.length) return null;
          const ok = own.filter((a) => a.correct).length;
          return <p key={l.id} className="text-sm">{l.title}: <span className="text-mint">{ok}</span> / <span className="text-danger">{own.length - ok}</span></p>;
        })}
      </PixelCard>
      <PixelCard className="space-y-2">
        <h2 className="text-[10px]">Últimas respostas</h2>
        {attempts.slice(-20).reverse().map((a, i) => (
          <p key={i} className={`text-sm ${a.correct ? 'text-mint' : 'text-danger'}`}>
            {new Date(a.at).toLocaleString('pt-BR')} · {title(a.lessonId)} · {a.correct ? 'acerto' : 'erro'}
          </p>
        ))}
      </PixelCard>
      {confirming ? (
        <div className="flex flex-wrap items-center gap-3">
          <span>Apagar todo o progresso e as cartas?</span>
          <PixelButton className="is-wrong" onClick={reset}>APAGAR</PixelButton>
          <PixelButton onClick={() => setConfirming(false)}>CANCELAR</PixelButton>
        </div>
      ) : (
        <PixelButton onClick={() => setConfirming(true)}>REINICIAR PROGRESSO</PixelButton>
      )}
    </div>
  );
}
