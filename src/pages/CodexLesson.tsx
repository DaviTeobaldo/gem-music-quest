import { useState } from 'react';
import { ExerciseCard } from '../components/exercises/ExerciseCard';
import { Breadcrumb } from '../components/layout/Breadcrumb';
import { ConductingDiagram } from '../components/music/ConductingDiagram';
import { PlayButton } from '../components/music/PlayButton';
import { Score } from '../components/music/Score';
import { DialogBox } from '../components/ui/DialogBox';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelCard } from '../components/ui/PixelCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { LESSONS } from '../content/lessons';
import { useKey } from '../hooks/useKey';
import { useGameStore } from '../store/useGameStore';

export function CodexLesson() {
  const { lessonId, answer, completeLesson, addCard, cards, stars, go, openLesson } = useGameStore();
  const index = Math.max(0, LESSONS.findIndex((l) => l.id === lessonId));
  const lesson = LESSONS[index];
  const next = LESSONS[index + 1];
  const total = lesson.dialogs.length + lesson.exercises.length;
  const [step, setStep] = useState(0);
  const [hits, setHits] = useState(0);
  const dialog = lesson.dialogs[step];
  const exercise = lesson.exercises[step - lesson.dialogs.length];
  const saved = cards.some((c) => c.front === lesson.card.front);

  const advance = () => {
    if (step === total - 1) completeLesson(lesson.id, hits / lesson.exercises.length);
    setStep(step + 1);
  };
  useKey(['Enter'], advance, Boolean(dialog));

  return (
    <div className="space-y-5">
      <Breadcrumb lesson={`Aula ${index + 1}`} />
      <ProgressBar value={step} max={total} label="Progresso da aula" />
      <h1 className="text-sm">{lesson.title}</h1>
      {dialog && (
        <>
          <DialogBox key={step} text={dialog.text} onNext={advance}>
            {dialog.score && <Score spec={dialog.score} label={`Exemplo: ${lesson.title}`} />}
            {dialog.diagram && <ConductingDiagram />}
            {dialog.audio && <PlayButton example={dialog.audio} />}
          </DialogBox>
          <PixelButton gold onClick={advance}>▶ AVANÇAR</PixelButton>
        </>
      )}
      {exercise && (
        <>
          <DialogBox text="Hora do desafio!" />
          <ExerciseCard
            key={exercise.id} exercise={exercise} onContinue={advance}
            onResult={(ok) => {
              if (ok) setHits((h) => h + 1);
              answer(lesson.id, exercise.id, ok);
            }}
          />
        </>
      )}
      {step >= total && (
        <PixelCard gold className="space-y-4 text-center">
          <h2 className="text-xs text-mint">MASMORRA CONCLUÍDA</h2>
          <p>Acertos: {hits}/{lesson.exercises.length} · Melhor resultado: {stars[lesson.id]} de 3 estrelas</p>
          <div className="flex flex-wrap justify-center gap-3">
            {next && <PixelButton gold onClick={() => openLesson(next.id)}>▶ PRÓXIMA AULA</PixelButton>}
            <PixelButton onClick={() => go('map')}>MUNDO</PixelButton>
          </div>
        </PixelCard>
      )}
      <PixelButton disabled={saved} onClick={() => addCard(lesson.card.front, lesson.card.back)}>
        {saved ? 'CARTA NO BARALHO' : '+ CARTA'}
      </PixelButton>
    </div>
  );
}
