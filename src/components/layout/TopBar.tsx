import { currentStreak, levelFromXp, useGameStore } from '../../store/useGameStore';
import type { Page } from '../../types/game';
import { PixelButton } from '../ui/PixelButton';

const LINKS: { page: Page; label: string }[] = [
  { page: 'metronome', label: 'METRÔNOMO' },
  { page: 'decks', label: 'BARALHOS' },
  { page: 'badges', label: 'INSÍGNIAS' },
  { page: 'report', label: 'RELATÓRIO' },
  { page: 'boss', label: 'CHEFÃO FINAL · MISTO' },
];

export function TopBar() {
  const { go, xp, streak, lastDay } = useGameStore();
  return (
    <header className="space-y-3">
      <nav className="flex flex-wrap gap-3">
        {LINKS.map((l) => (
          <PixelButton key={l.page} gold={l.page === 'boss'} onClick={() => go(l.page)}>{l.label}</PixelButton>
        ))}
      </nav>
      <p className="font-pixel text-[9px] text-mint">NÍVEL {levelFromXp(xp)} · {xp} XP · STREAK {currentStreak({ streak, lastDay })}</p>
    </header>
  );
}
