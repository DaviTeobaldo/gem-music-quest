import { create } from 'zustand';

/** Texto da tela atual, disponível para a leitura em voz alta. Não é persistido. */
export const useReaderStore = create<{ text: string; setText: (text: string) => void }>()((set) => ({
  text: '',
  setText: (text) => set({ text }),
}));
