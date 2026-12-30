import { PixelCard } from '../components/ui/PixelCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { BADGES } from '../content/badges';
import { currentStreak, levelFromXp, useGameStore } from '../store/useGameStore';

export function Badges() {
  const state = useGameStore();
  return (
    <div className="space-y-5">
      <h1 className="text-sm">INSÍGNIAS</h1>
      <p>Nível {levelFromXp(state.xp)} · {state.xp} XP · Sequência: {currentStreak(state)} dia(s)</p>
      <ProgressBar value={state.xp % 100} max={100} label="XP para o próximo nível" />
      <div className="grid gap-4 sm:grid-cols-2">
        {BADGES.map((b) => {
          const earned = state.badges.includes(b.id);
          return (
            <PixelCard key={b.id} gold={earned} className={earned ? '' : 'opacity-60'}>
              <h2 className="text-[10px]">{earned ? '★' : '🔒'} {b.title}</h2>
              <p className="text-sm">{b.description}</p>
            </PixelCard>
          );
        })}
      </div>
    </div>
  );
}
