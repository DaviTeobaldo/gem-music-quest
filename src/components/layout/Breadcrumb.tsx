import { useGameStore } from '../../store/useGameStore';

export function Breadcrumb({ lesson }: { lesson: string }) {
  const go = useGameStore((s) => s.go);
  return (
    <nav aria-label="Trilha" className="flex flex-wrap gap-2 font-pixel text-[9px]">
      <button type="button" className="text-cyan underline" onClick={() => go('map')}>INÍCIO</button>
      <span aria-hidden>&gt;</span>
      <span>{lesson}</span>
      <span aria-hidden>&gt;</span>
      <span className="text-gold-light">Codex</span>
    </nav>
  );
}
