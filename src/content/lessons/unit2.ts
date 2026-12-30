import type { Lesson } from '../../types/game';
import type { Barline, Duration, NoteEvent, ScoreSpec } from '../../types/music';
import { note, sound, staff } from '../helpers';

const rest = (duration: Duration): NoteEvent => ({ key: 'b/4', duration, rest: true });
const bars = (measures: NoteEvent[][], barline: Barline = 'single'): ScoreSpec => ({ clef: 'treble', timeSignature: '4/4', measures, barline });
const g = (d: Duration = 'q') => note('g/4', d);
const four = () => [g(), g(), g(), g()];

export const unit2: Lesson[] = [
  {
    id: 'u2-figuras', unit: 2, msaSection: '2.1', title: 'Figuras Musicais', subject: 'Sons, pausas e equivalências',
    dialogs: [
      { text: 'As figuras escrevem a duração do som, do silêncio e o ritmo. A nota representa o som; a pausa, o silêncio.', score: staff('treble', g('h'), rest('h')) },
      { text: 'Números de equivalência: semibreve 1, mínima 2, semínima 4, colcheia 8, semicolcheia 16. Indicam quantas de cada cabem em uma semibreve.', score: staff('treble', g('w'), g('h'), g(), g('8'), g('16')) },
      { text: 'Partes da figura: cabeça, haste e bandeirola (colchete). Fusa e semifusa não são abordadas, pois o hinário não as utiliza.' },
    ],
    exercises: [
      { id: 'e1', kind: 'match', prompt: 'Associe a figura ao número de equivalência.', pairs: [{ symbol: 'Semibreve', definition: '1' }, { symbol: 'Mínima', definition: '2' }, { symbol: 'Semínima', definition: '4' }, { symbol: 'Colcheia', definition: '8' }, { symbol: 'Semicolcheia', definition: '16' }], explanation: 'O número compara cada figura com a semibreve.' },
      { id: 'e2', kind: 'duration', prompt: 'Quantas colcheias equivalem à figura abaixo?', question: staff('treble', g('h')), answer: 4, unit: 'colcheias', explanation: 'Uma mínima equivale a 4 colcheias.' },
      { id: 'e3', kind: 'ordering', prompt: 'Ordene da maior para a menor duração.', items: ['Semibreve', 'Mínima', 'Semínima', 'Colcheia', 'Semicolcheia'], explanation: 'Cada figura vale a metade da anterior.' },
      { id: 'e4', kind: 'scoreId', prompt: 'O que representa este sinal?', score: staff('treble', rest('q')), options: ['Pausa de mínima', 'Pausa de semínima', 'Pausa de colcheia'], answer: 1, explanation: 'É a pausa de semínima.' },
    ],
    card: { front: 'Quais são os números de equivalência?', back: 'Semibreve 1, mínima 2, semínima 4, colcheia 8, semicolcheia 16.' },
  },
  {
    id: 'u2-compasso', unit: 2, msaSection: '2.2', title: 'Compasso', subject: 'A divisão da música em tempos regulares',
    dialogs: [{ text: 'Compasso é a divisão de um trecho musical em séries regulares de tempos. São pequenas seções que auxiliam a entoar corretamente.', score: bars([four(), four()]) }],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'O compasso é a divisão do trecho musical em:', options: ['claves diferentes', 'séries regulares de tempos', 'volumes distintos'], answer: 1, explanation: 'Cada série regular de tempos forma um compasso.' },
      { id: 'e2', kind: 'scoreId', prompt: 'Quantos compassos há neste trecho?', score: bars([four(), [g('h'), g('h')], [g('w')]]), options: ['3', '4', '7'], answer: 0, explanation: 'As barras delimitam três compassos.' },
    ],
    card: { front: 'O que é compasso?', back: 'A divisão de um trecho musical em séries regulares de tempos.' },
  },
  {
    id: 'u2-barras', unit: 2, msaSection: '2.3', title: 'Barras de Compasso', subject: 'Simples, dupla e final',
    dialogs: [
      { text: 'Barra simples: uma linha vertical; encerra um compasso e inicia o seguinte.', score: bars([four(), four()]) },
      { text: 'Barra dupla: duas linhas paralelas; separa seções, como estrofe e Coro. Nem sempre encerra um compasso (hinos 46 e 54).', score: bars([four()], 'double') },
      { text: 'Barra final: a segunda linha é mais grossa; indica o fim do hino ou da peça.', score: bars([[g('w')]], 'end') },
    ],
    exercises: [
      { id: 'e1', kind: 'scoreId', prompt: 'Que barra encerra este trecho?', score: bars([[g('w')]], 'double'), options: ['Simples', 'Final', 'Dupla'], answer: 2, explanation: 'São duas linhas de mesma espessura.' },
      { id: 'e2', kind: 'scoreId', prompt: 'E neste?', score: bars([[g('w')]], 'end'), options: ['Final', 'Dupla', 'Simples'], answer: 0, explanation: 'A segunda linha é mais grossa.' },
      { id: 'e3', kind: 'match', prompt: 'Associe a barra à função.', pairs: [{ symbol: 'Simples', definition: 'Separa compassos' }, { symbol: 'Dupla', definition: 'Separa seções' }, { symbol: 'Final', definition: 'Encerra a peça' }], explanation: 'Cada barra comunica uma instrução.' },
    ],
    card: { front: 'Quais são as barras da seção 2.3?', back: 'Simples (compassos), dupla (seções) e final (fim da peça).' },
  },
  {
    id: 'u2-formula', unit: 2, msaSection: '2.4', title: 'Fórmula de Compasso em 4', subject: 'O compasso 4/4',
    dialogs: [{ text: 'O número superior indica a quantidade de tempos; o inferior, a figura que vale um tempo. Em 4/4 há 4 tempos, e a semínima (4) representa cada um.', score: bars([four()]), audio: sound(['g/4', 'g/4', 'g/4', 'g/4']) }],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'Em 4/4, o número inferior indica:', options: ['a semínima como um tempo', 'quatro compassos', 'a velocidade'], answer: 0, explanation: '4 é o número de equivalência da semínima.' },
      { id: 'e2', kind: 'duration', prompt: 'Em 4/4, quantos tempos somam estas figuras?', question: staff('treble', g('h'), g('8'), g('8')), answer: 3, unit: 'tempos', explanation: '2 + 0,5 + 0,5 = 3.' },
      { id: 'e3', kind: 'scoreId', prompt: 'Que figura completa este compasso?', score: bars([[g('h'), g()]]), options: ['Mínima', 'Semínima', 'Colcheia'], answer: 1, explanation: 'Há 3 tempos; falta 1.' },
    ],
    card: { front: 'O que determina a fórmula 4/4?', back: '4 tempos por compasso; a semínima vale um tempo.' },
  },
  {
    id: 'u2-ritmo', unit: 2, msaSection: '2.5', title: 'Ritmo e Pulsação', subject: 'Sons no tempo e batida regular',
    dialogs: [
      { text: 'Ritmo é a distribuição dos sons no tempo, com sons longos, curtos e silêncios.', audio: { bpm: 90, events: [g('h'), g(), g('8'), g('8')] } },
      { text: 'Pulsação é a batida que marca os espaços de tempo, como o coração ou o pisca-alerta.', audio: sound(['c/5', 'c/5', 'c/5', 'c/5']) },
    ],
    exercises: [
      { id: 'e1', kind: 'ear', prompt: 'Qual exemplo tem apenas batidas regulares?', audio: [{ bpm: 100, events: [g('h'), g('8'), g('8'), g()] }, sound(['g/4', 'g/4', 'g/4', 'g/4'], { bpm: 100 })], options: ['Som 1', 'Som 2'], answer: 1, explanation: 'O segundo repete durações iguais.' },
      { id: 'e2', kind: 'quiz', prompt: 'Qual é um exemplo de pulsação constante?', options: ['Uma trovoada', 'Uma conversa', 'O pisca-alerta do carro'], answer: 2, explanation: 'Os intervalos entre os pulsos são semelhantes.' },
    ],
    card: { front: 'O que é pulsação?', back: 'Pulso regular de batidas constantes, com a mesma duração.' },
  },
  {
    id: 'u2-exercicios', unit: 2, msaSection: '2.6', title: 'Exercícios Rítmicos', subject: 'Como marcar a pulsação',
    dialogs: [
      { text: 'Marque a pulsação com palmas, com a mão sobre uma superfície (movendo o braço, não o pulso), com um lápis ou com baqueta.' },
      { text: 'Com mão ou objeto: prepare na altura do peito; comece pela batida embaixo; mova em linha reta, para baixo e para cima, sem passar da linha dos olhos.' },
    ],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'Ao bater sobre a mesa, deve-se movimentar:', options: ['o braço', 'apenas o pulso', 'o ombro'], answer: 0, explanation: 'Movimenta-se o braço, e não o pulso.' },
      { id: 'e2', kind: 'ordering', prompt: 'Ordene a realização do primeiro pulso.', items: ['Preparar na altura do peito', 'Bater embaixo', 'Subir em linha reta', 'Bater novamente embaixo'], explanation: 'O movimento inicia e termina no ponto inferior.' },
      { id: 'e3', kind: 'quiz', prompt: 'Ao subir, a mão não deve passar:', options: ['do peito', 'da linha dos olhos', 'da cintura'], answer: 1, explanation: 'A linha dos olhos é o limite.' },
    ],
    card: { front: 'Onde começa a preparação e a primeira batida?', back: 'Preparação na altura do peito; a pulsação começa com a batida embaixo.' },
  },
];
