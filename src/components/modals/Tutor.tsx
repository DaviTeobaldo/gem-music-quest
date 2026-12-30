import { useState } from 'react';
import { LESSONS } from '../../content/lessons';
import { useGameStore } from '../../store/useGameStore';
import { Modal } from '../ui/Modal';

const plain = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Consulta local ao conteúdo das aulas; não utiliza inteligência artificial. */
export function Tutor({ onClose }: { onClose: () => void }) {
  const { page, lessonId } = useGameStore();
  const [query, setQuery] = useState('');
  const current = page === 'lesson' ? LESSONS.find((l) => l.id === lessonId) : undefined;
  const term = plain(query.trim());
  const found = term
    ? LESSONS.filter((l) => plain([l.title, l.subject, ...l.dialogs.map((d) => d.text)].join(' ')).includes(term))
    : current ? [current] : [];

  return (
    <Modal title="TUTOR" onClose={onClose}>
      <input
        aria-label="Buscar no conteúdo" placeholder="Buscar: clave, pausa, pulsação..." value={query}
        onChange={(e) => setQuery(e.target.value)} className="mb-3 w-full border-2 border-white bg-night p-2"
      />
      <div className="max-h-[50vh] space-y-4 overflow-y-auto">
        {found.map((l) => (
          <article key={l.id} className="space-y-2">
            <h3 className="text-[10px] text-cyan">{l.title} (MSA {l.msaSection})</h3>
            {l.dialogs.map((d) => <p key={d.text} className="text-sm">{d.text}</p>)}
          </article>
        ))}
        {!found.length && <p className="text-sm">{term ? 'Nenhuma aula contém esse termo.' : 'Digite um termo para consultar as aulas.'}</p>}
      </div>
    </Modal>
  );
}
