import { useEffect } from 'react';

/** Atalho global; ignorado em campos de formulário e botões focados (evita acionamento duplo). */
export function useKey(keys: string[], handler: (key: string) => void, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const listener = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const native = e.key === 'Enter' || e.key === ' ' ? 'input, textarea, select, button' : 'input, textarea, select';
      if (e.repeat || target.closest(native) || !keys.includes(e.key)) return;
      e.preventDefault();
      handler(e.key);
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  });
}
