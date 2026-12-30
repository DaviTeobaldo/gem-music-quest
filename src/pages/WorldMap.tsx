import { TopBar } from '../components/layout/TopBar';
import { LESSONS } from '../content/lessons';
import { UNITS } from '../content/units';
import { audio } from '../services/audioEngine';
import { useGameStore } from '../store/useGameStore';

export function WorldMap() {
  const { stars, openLesson } = useGameStore();
  return (
    <div className="space-y-8">
      <TopBar />
      {UNITS.map((unit) => (
        <section key={unit.id} className="space-y-4">
          <h2 className="text-xs text-gold-light">Unidade {unit.id}: {unit.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((lesson, i) => {
              if (lesson.unit !== unit.id) return null;
              const n = stars[lesson.id] ?? 0;
              return (
                <button
                  key={lesson.id} type="button" className="pixel-card space-y-2 text-left hover:border-gold-light"
                  onClick={() => { audio.sfx('select'); openLesson(lesson.id); }}
                >
                  <h3 className="text-[10px]">Aula {i + 1}: {lesson.title}</h3>
                  <p className="text-sm">{lesson.subject}</p>
                  <p className="text-gold-light">{'★'.repeat(n)}{'☆'.repeat(3 - n)} {n === 0 && <span className="text-xs text-cyan">novo</span>}</p>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
