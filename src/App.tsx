import { useState } from 'react';
import { Dock } from './components/layout/Dock';
import { Tutor } from './components/modals/Tutor';
import { PixelButton } from './components/ui/PixelButton';
import { Badges } from './pages/Badges';
import { BossArena } from './pages/BossArena';
import { CodexLesson } from './pages/CodexLesson';
import { Decks } from './pages/Decks';
import { Intro } from './pages/Intro';
import { MetronomeLab } from './pages/MetronomeLab';
import { Report } from './pages/Report';
import { TitleScreen } from './pages/TitleScreen';
import { WorldMap } from './pages/WorldMap';
import { useGameStore } from './store/useGameStore';

const PAGES = {
  title: TitleScreen, map: WorldMap, lesson: CodexLesson, boss: BossArena,
  metronome: MetronomeLab, decks: Decks, badges: Badges, report: Report,
};

export default function App() {
  const { page, lessonId, player } = useGameStore();
  const [tutor, setTutor] = useState(false);
  const Current = PAGES[page];
  if (!player) return <main className="mx-auto max-w-5xl overflow-x-hidden p-4"><Intro /></main>;
  return (
    <main className="mx-auto max-w-5xl p-4 pb-40">
      <Current key={page === 'lesson' ? lessonId : page} />
      {(page === 'map' || page === 'lesson') && (
        <PixelButton className="!fixed bottom-3 left-3 z-20" onClick={() => setTutor(true)}>TUTOR</PixelButton>
      )}
      {tutor && <Tutor onClose={() => setTutor(false)} />}
      <Dock />
    </main>
  );
}
