import { useEffect, useRef } from 'react';
import { Accidental, Barline, Beam, Formatter, Renderer, Stave, StaveNote, Voice } from 'vexflow';
import type { Barline as Bar, Clef, NoteEvent, ScoreSpec } from '../../types/music';

const END_BARS: Record<Bar, number> = { single: Barline.type.SINGLE, double: Barline.type.DOUBLE, end: Barline.type.END };
// Posição vertical das pausas em cada clave: [demais pausas, pausa de semibreve]
const RESTS: Record<Clef, [string, string]> = { treble: ['b/4', 'd/5'], alto: ['c/4', 'e/4'], bass: ['d/3', 'f/3'] };

function toNote(e: NoteEvent, clef: Clef) {
  const key = e.rest ? RESTS[clef][e.duration === 'w' ? 1 : 0] : e.key;
  const note = new StaveNote({ clef, keys: [key], duration: e.rest ? `${e.duration}r` : e.duration, auto_stem: true });
  const accidental = e.key.split('/')[0].slice(1);
  if (!e.rest && accidental) note.addModifier(new Accidental(accidental), 0);
  return note;
}

export function Score({ spec, label }: { spec: ScoreSpec; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.innerHTML = '';
    const widths = spec.measures.map((m, i) => Math.max(120, m.length * 40) + (i === 0 ? 80 : 0));
    const renderer = new Renderer(host, Renderer.Backends.SVG);
    renderer.resize(widths.reduce((a, b) => a + b, 20), 150);
    const context = renderer.getContext();
    let x = 10;
    spec.measures.forEach((events, i) => {
      const stave = new Stave(x, 20, widths[i]);
      if (i === 0) {
        stave.addClef(spec.clef);
        if (spec.timeSignature) stave.addTimeSignature(spec.timeSignature);
      }
      if (i === spec.measures.length - 1) stave.setEndBarType(END_BARS[spec.barline ?? 'single']);
      stave.setContext(context).draw();
      if (events.length) {
        const notes = events.map((e) => toNote(e, spec.clef));
        const beams = Beam.generateBeams(notes.filter((n) => !n.isRest()));
        const voice = new Voice({ num_beats: 4, beat_value: 4 }).setMode(Voice.Mode.SOFT).addTickables(notes);
        new Formatter().joinVoices([voice]).formatToStave([voice], stave);
        voice.draw(context, stave);
        beams.forEach((b) => b.setContext(context).draw());
      }
      x += widths[i];
    });
  }, [spec]);

  return <div ref={ref} className="score-sheet" role="img" aria-label={label} />;
}
