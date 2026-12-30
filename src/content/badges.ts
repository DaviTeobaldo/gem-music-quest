import type { Progress } from '../types/game';

export const BADGES: { id: string; title: string; description: string; earned: (p: Progress) => boolean }[] = [
  { id: 'first', title: 'Primeira Nota', description: 'Acerte um desafio.', earned: (p) => p.attempts.some((a) => a.correct) },
  { id: 'lesson', title: 'Primeira Masmorra', description: 'Conclua uma aula.', earned: (p) => Object.keys(p.stars).length >= 1 },
  { id: 'stars', title: 'Três Estrelas', description: 'Obtenha 3 estrelas em uma aula.', earned: (p) => Object.values(p.stars).includes(3) },
  { id: 'streak', title: 'Pulsação Constante', description: 'Estude 7 dias seguidos.', earned: (p) => p.streak >= 7 },
  { id: 'cards', title: 'Colecionador', description: 'Reúna 10 cartas.', earned: (p) => p.cards.length >= 10 },
];
