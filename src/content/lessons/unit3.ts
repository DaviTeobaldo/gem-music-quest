import type { Lesson } from '../../types/game';
import { note, sound, staff } from '../helpers';

const phrase = [note('g/4'), note('g/4'), note('a/4'), note('b/4')];

export const unit3: Lesson[] = [
  {
    id: 'u3-endecagrama', unit: 3, msaSection: '3.1', title: 'Endecagrama', subject: 'As três claves em 11 linhas',
    dialogs: [
      { text: 'A clave também determina a altura do som. A de Sol é mais aguda que a de Dó, que é mais aguda que a de Fá. O endecagrama reúne as três em um sistema de 11 linhas.' },
      { text: 'O mesmo Dó3 na Clave de Sol.', score: staff('treble', note('c/4', 'w')), audio: sound(['c/4'], {}, 'w') },
      { text: 'Na Clave de Dó.', score: staff('alto', note('c/4', 'w')) },
      { text: 'E na Clave de Fá. A escrita muda; o som é exatamente o mesmo.', score: staff('bass', note('c/4', 'w')) },
    ],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'Quantas linhas tem o endecagrama?', options: ['5', '10', '11'], answer: 2, explanation: 'É um sistema de 11 linhas.' },
      { id: 'e2', kind: 'ordering', prompt: 'Ordene as claves da mais aguda à mais grave.', items: ['Sol', 'Dó', 'Fá'], explanation: 'Sol é mais aguda que Dó, que é mais aguda que Fá.' },
      { id: 'e3', kind: 'scoreId', prompt: 'Que nota é esta, na Clave de Fá?', score: staff('bass', note('c/4', 'w')), options: ['Dó3', 'Mi', 'Lá'], answer: 0, explanation: 'É o Dó3, na 1ª linha suplementar superior.' },
    ],
    card: { front: 'O que é o endecagrama?', back: 'Sistema de 11 linhas que alinha as claves de Sol, Dó e Fá.' },
  },
  {
    id: 'u3-leituras', unit: 3, msaSection: '3.2', title: 'Leituras e Solfejo', subject: 'Leitura rítmica, métrica e solfejo',
    dialogs: [
      { text: 'Leitura rítmica: falar “TA” com o ritmo escrito. Leitura métrica: falar o nome das notas, sem cantar, no ritmo. Solfejo: cantar as notas na altura e no ritmo.', score: staff('treble', ...phrase), audio: sound(['g/4', 'g/4', 'a/4', 'b/4']) },
      { text: 'Na Fase 3 usa-se apenas a leitura rítmica. A métrica vem na fase seguinte, e nela o candidato pode solfejar, se quiser.' },
    ],
    exercises: [
      { id: 'e1', kind: 'match', prompt: 'Associe a prática à descrição.', pairs: [{ symbol: 'Rítmica', definition: 'Falar TA' }, { symbol: 'Métrica', definition: 'Falar as notas' }, { symbol: 'Solfejo', definition: 'Cantar as notas' }], explanation: 'As três respeitam o ritmo escrito.' },
      { id: 'e2', kind: 'scoreId', prompt: 'Na leitura métrica, como se lê este trecho?', score: staff('treble', ...phrase), options: ['TA TA TA TA', 'Sol Sol Lá Si', 'Mi Mi Fá Sol'], answer: 1, explanation: 'Fala-se o nome de cada nota, sem cantar.' },
    ],
    card: { front: 'Diferencie leitura rítmica, métrica e solfejo.', back: 'Falar TA; falar as notas; cantar as notas na altura. Sempre no ritmo.' },
  },
  {
    id: 'u3-conducao', unit: 3, msaSection: '3.3', title: 'Movimentos de Condução', subject: 'Janela de movimento e mesa invisível',
    dialogs: [
      { text: 'A condução representa visualmente a pulsação da fórmula de compasso. Destros usam a mão direita; canhotos escolhem uma mão e a mantêm.' },
      { text: 'Fique na janela de movimento, nem pequeno nem expansivo. Toque, em cada ponto, uma mesa invisível.' },
      { text: 'O pé pode marcar levemente, com os dedos, junto do metrônomo, sem ser percebido pelos outros músicos.' },
    ],
    exercises: [
      { id: 'e1', kind: 'match', prompt: 'Associe a orientação ao sentido.', pairs: [{ symbol: 'Janela', definition: 'Limite do espaço' }, { symbol: 'Mesa', definition: 'Ponto de batida' }, { symbol: 'Pé', definition: 'Apenas os dedos' }], explanation: 'São as orientações da seção 3.3.' },
      { id: 'e2', kind: 'quiz', prompt: 'Para marcar a pulsação no pé, recomenda-se usar:', options: ['o calcanhar', 'a planta inteira', 'os dedos'], answer: 2, explanation: 'Movimentos leves com os dedos.' },
    ],
    card: { front: 'O que é o movimento de condução?', back: 'A representação visual da pulsação determinada pela fórmula de compasso.' },
  },
  {
    id: 'u3-solfejo4', unit: 3, msaSection: '3.4', title: 'Movimento de Solfejo em 4', subject: 'Os quatro pontos da condução',
    dialogs: [{ text: 'Em 4/4, cada tempo é um movimento: 1º embaixo, 2º para dentro, 3º para fora, 4º em cima. Parta do peito; cada movimento começa na batida e termina no ponto seguinte.', diagram: 'solfejo4' }],
    exercises: [
      { id: 'e1', kind: 'ordering', prompt: 'Ordene a posição dos quatro pontos.', items: ['Embaixo', 'Para dentro', 'Para fora', 'Em cima'], explanation: 'Ordem dos tempos 1 a 4.' },
      { id: 'e2', kind: 'quiz', prompt: 'Onde fica o ponto do 3º tempo?', options: ['Fora', 'Dentro', 'Em cima'], answer: 0, explanation: 'O 3º vai para fora.' },
    ],
    card: { front: 'Qual a ordem do movimento em 4?', back: 'Embaixo, para dentro, para fora, em cima.' },
  },
  {
    id: 'u3-metronomo', unit: 3, msaSection: '3.5', title: 'Metrônomo', subject: 'Velocidade e regularidade',
    dialogs: [
      { text: 'O metrônomo emite cliques a uma velocidade ajustável; determina o andamento e mantém a pulsação regular. Pode ser mecânico (Maelzel) ou digital.', audio: sound(['c/6', 'c/6', 'c/6', 'c/6'], { bpm: 80, timbre: 'square', volume: 0.1 }, '16') },
      { text: 'Semínima = 100 significa 100 batidas por minuto. Nos hinos, em faixas como 60 a 80, recomenda-se um andamento na média.' },
    ],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'Um hino indica semínima = 60 – 80. Recomenda-se cerca de:', options: ['60', '70', '80'], answer: 1, explanation: 'O recomendável é a média da faixa.' },
      { id: 'e2', kind: 'ear', prompt: 'Qual pulsação é mais rápida?', audio: [sound(['c/5', 'c/5', 'c/5', 'c/5'], { bpm: 132 }), sound(['c/5', 'c/5', 'c/5', 'c/5'], { bpm: 66 })], options: ['Som 1', 'Som 2'], answer: 0, explanation: 'Há mais batidas por minuto no primeiro.' },
    ],
    card: { front: 'Para que serve o metrônomo?', back: 'Determinar a velocidade e manter a pulsação regular.' },
  },
];
