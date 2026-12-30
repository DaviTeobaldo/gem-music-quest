import { useEffect, useRef, type ReactNode } from 'react';

/** Usa <dialog>, que fornece foco confinado e fechamento com ESC. */
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} onClose={onClose} className="pixel-card-gold w-[min(92vw,32rem)] text-white backdrop:bg-black/70">
      <header className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xs text-gold-light">{title}</h2>
        <button type="button" className="pixel-btn" aria-label="Fechar" onClick={() => ref.current?.close()}>X</button>
      </header>
      {children}
    </dialog>
  );
}
