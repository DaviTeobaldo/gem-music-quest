import type { Lesson } from '../../types/game';
import { note, SCALE, sound, staff } from '../helpers';

export const unit1: Lesson[] = [
  {
    id: 'u1-musica-som', unit: 1, msaSection: '1.1', title: 'Música e Som', subject: 'O que é música e o que é som',
    dialogs: [
      { text: 'No contexto da música sacra, para louvores e súplicas a Deus, música é a arte de expressar sentimentos com sons coordenados, de vozes ou instrumentos.' },
      { text: 'Som é tudo o que ouvimos: ondas que se propagam no ar e são captadas pelos ouvidos.', audio: sound(['c/4', 'e/4', 'g/4']) },
      { text: 'Os instrumentos da orquestra (MOO, p. 9) reúnem o órgão eletrônico, as cordas, as madeiras e os metais.' },
    ],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'Segundo o MSA, a música é a arte de expressar sentimentos por meio de:', options: ['sons coordenados', 'quaisquer ruídos', 'palavras escritas'], answer: 0, explanation: 'Os sons são coordenados e produzidos por voz ou instrumento.' },
      { id: 'e2', kind: 'match', prompt: 'Associe o instrumento à sua família.', pairs: [{ symbol: 'Violino', definition: 'Cordas' }, { symbol: 'Oboé', definition: 'Madeiras' }, { symbol: 'Trombone', definition: 'Metais' }, { symbol: 'Órgão', definition: 'Teclados' }], explanation: 'Classificação dos instrumentos conforme o MOO.' },
      { id: 'e3', kind: 'quiz', prompt: 'O saxofone, embora feito de metal, pertence a qual família?', options: ['Metais', 'Madeiras', 'Cordas'], answer: 1, explanation: 'Na relação do MOO, os saxofones estão entre as madeiras.' },
    ],
    card: { front: 'O que é som?', back: 'Tudo o que ouvimos: ondas propagadas no ar e captadas pelos ouvidos.' },
  },
  {
    id: 'u1-elementos', unit: 1, msaSection: '1.2', title: 'Elementos da Música', subject: 'Melodia, harmonia e ritmo',
    dialogs: [
      { text: 'Melodia é a produção ordenada de sons sucessivos. Cada voz de um hino, sozinha, é uma melodia.', score: staff('treble', note('c/4'), note('d/4'), note('e/4'), note('g/4')), audio: sound(['c/4', 'd/4', 'e/4', 'g/4']) },
      { text: 'Harmonia é a produção ordenada de sons diferentes e simultâneos, como soprano, contralto, tenor e baixo juntos.' },
      { text: 'Ritmo é a disposição ordenada dos sons no tempo, combinando sons curtos, longos e silêncios.' },
    ],
    exercises: [
      { id: 'e1', kind: 'match', prompt: 'Associe o elemento à definição.', pairs: [{ symbol: 'Melodia', definition: 'Sons sucessivos' }, { symbol: 'Harmonia', definition: 'Sons simultâneos' }, { symbol: 'Ritmo', definition: 'Sons e silêncios no tempo' }], explanation: 'São os três elementos mais importantes da música.' },
      { id: 'e2', kind: 'quiz', prompt: 'A voz do baixo, entoada sozinha, é:', options: ['harmonia', 'apenas ritmo', 'melodia'], answer: 2, explanation: 'Considerada individualmente, cada voz é uma melodia.' },
      { id: 'e3', kind: 'quiz', prompt: 'Soprano, contralto, tenor e baixo soando juntos formam:', options: ['harmonia', 'timbre', 'melodia única'], answer: 0, explanation: 'Há harmonia quando mais de uma voz soa ao mesmo tempo.' },
    ],
    card: { front: 'Quais são os elementos da música?', back: 'Melodia, harmonia e ritmo.' },
  },
  {
    id: 'u1-propriedades', unit: 1, msaSection: '1.3', title: 'Propriedades do Som', subject: 'Timbre, duração, altura e intensidade',
    dialogs: [
      { text: 'Timbre é a “cor” do som: distingue as fontes sonoras, ainda que toquem a mesma altura e intensidade.' },
      { text: 'Duração é o tempo de sustentação do som. Altura depende da frequência: menor é mais grave, maior é mais agudo.', audio: sound(['c/3', 'c/5']) },
      { text: 'Intensidade é o volume: som fraco ou forte.' },
    ],
    exercises: [
      { id: 'e1', kind: 'ear', prompt: 'Qual som é mais agudo?', audio: [sound(['c/4'], {}, 'h'), sound(['a/4'], {}, 'h')], options: ['Som 1', 'Som 2'], answer: 1, explanation: 'O segundo tem frequência maior.' },
      { id: 'e2', kind: 'ear', prompt: 'Que propriedade muda entre os dois sons?', audio: [sound(['g/4'], { volume: 0.05 }, 'h'), sound(['g/4'], { volume: 0.5 }, 'h')], options: ['Altura', 'Intensidade', 'Duração'], answer: 1, explanation: 'Mudou apenas o volume.' },
      { id: 'e3', kind: 'ear', prompt: 'Que propriedade muda agora?', audio: [sound(['e/4'], { timbre: 'sine' }, 'h'), sound(['e/4'], { timbre: 'square', volume: 0.1 }, 'h')], options: ['Timbre', 'Altura', 'Duração'], answer: 0, explanation: 'A nota e a duração são iguais; muda a cor do som.' },
      { id: 'e4', kind: 'match', prompt: 'Associe a propriedade ao exemplo.', pairs: [{ symbol: 'Timbre', definition: 'Violino ou trompete' }, { symbol: 'Duração', definition: 'Curto ou longo' }, { symbol: 'Altura', definition: 'Grave ou agudo' }, { symbol: 'Intensidade', definition: 'Fraco ou forte' }], explanation: 'São as quatro principais propriedades do som.' },
    ],
    card: { front: 'Quais são as propriedades do som?', back: 'Timbre, duração, altura e intensidade.' },
  },
  {
    id: 'u1-notas', unit: 1, msaSection: '1.4', title: 'Notas Musicais', subject: 'As sete notas e sua ordem',
    dialogs: [
      { text: 'As notas são os sinais que representam o som na partitura. Do grave ao agudo: Dó, Ré, Mi, Fá, Sol, Lá e Si. Depois, repetem-se.', score: staff('treble', ...SCALE.map((k) => note(k))), audio: sound(SCALE) },
    ],
    exercises: [
      { id: 'e1', kind: 'ordering', prompt: 'Ordene as notas da mais grave à mais aguda, começando em Dó.', items: ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'], explanation: 'Dó, Ré, Mi, Fá, Sol, Lá, Si.' },
      { id: 'e2', kind: 'quiz', prompt: 'Que nota vem depois do Si, em sentido ascendente?', options: ['Lá', 'Dó', 'Sol'], answer: 1, explanation: 'As notas repetem-se a cada grupo de sete.' },
      { id: 'e3', kind: 'quiz', prompt: 'As notas representam, na escrita, principalmente:', options: ['o timbre', 'a intensidade', 'o som e sua altura'], answer: 2, explanation: 'A altura é identificada por notas, pentagrama e clave.' },
    ],
    card: { front: 'Quais são as notas, do grave ao agudo?', back: 'Dó, Ré, Mi, Fá, Sol, Lá, Si.' },
  },
  {
    id: 'u1-pentagrama', unit: 1, msaSection: '1.5', title: 'Pentagrama', subject: 'Linhas, espaços e linhas suplementares',
    dialogs: [
      { text: 'O pentagrama, ou pauta, tem 5 linhas e 4 espaços, contados sempre de baixo para cima.', score: staff('treble') },
      { text: 'Para sons além da pauta, usam-se linhas suplementares, contadas a partir do pentagrama. É comum usar no máximo 5.', score: staff('treble', note('c/4', 'h'), note('a/5', 'h')) },
    ],
    exercises: [
      { id: 'e1', kind: 'quiz', prompt: 'O pentagrama é formado por:', options: ['4 linhas e 5 espaços', '5 linhas e 4 espaços', '5 linhas e 5 espaços'], answer: 1, explanation: 'São 5 linhas e 4 espaços.' },
      { id: 'e2', kind: 'quiz', prompt: 'Em que sentido se contam linhas e espaços da pauta?', options: ['De baixo para cima', 'De cima para baixo', 'Do centro para fora'], answer: 0, explanation: 'A leitura é sempre de baixo para cima.' },
      { id: 'e3', kind: 'scoreId', prompt: 'Onde está escrita esta nota?', score: staff('treble', note('c/4', 'w')), options: ['No 1º espaço', 'Na 1ª linha', 'Na 1ª linha suplementar inferior'], answer: 2, explanation: 'A nota está abaixo da pauta, em linha suplementar.' },
    ],
    card: { front: 'O que é o pentagrama?', back: 'Conjunto de 5 linhas e 4 espaços, lidos de baixo para cima.' },
  },
  {
    id: 'u1-claves', unit: 1, msaSection: '1.6', title: 'Claves', subject: 'Clave de Sol, de Dó e de Fá',
    dialogs: [
      { text: 'A clave determina o nome da nota em sua linha de referência; dela se deduzem as demais. Deve aparecer no início de todos os pentagramas.' },
      { text: 'Clave de Sol (2ª linha): principalmente sons agudos.', score: staff('treble', note('g/4', 'w')) },
      { text: 'Clave de Dó (3ª linha): principalmente sons médios.', score: staff('alto', note('c/4', 'w')) },
      { text: 'Clave de Fá (4ª linha): principalmente sons graves.', score: staff('bass', note('f/3', 'w')) },
    ],
    exercises: [
      { id: 'e1', kind: 'match', prompt: 'Associe a clave à linha de referência.', pairs: [{ symbol: 'Sol', definition: '2ª linha' }, { symbol: 'Dó', definition: '3ª linha' }, { symbol: 'Fá', definition: '4ª linha' }], explanation: 'São as três posições usadas no hinário.' },
      { id: 'e2', kind: 'scoreId', prompt: 'Qual é esta nota, na Clave de Dó?', score: staff('alto', note('c/4', 'w')), options: ['Dó', 'Mi', 'Si'], answer: 0, explanation: 'Na 3ª linha, a Clave de Dó define a nota Dó.' },
      { id: 'e3', kind: 'scoreId', prompt: 'Qual é esta nota, na Clave de Fá?', score: staff('bass', note('a/3', 'w')), options: ['Fá', 'Lá', 'Dó'], answer: 1, explanation: 'Contando a partir do Fá na 4ª linha: Sol no 4º espaço, Lá na 5ª linha.' },
      { id: 'e4', kind: 'scoreId', prompt: 'Qual é esta nota, na Clave de Sol?', score: staff('treble', note('b/4', 'w')), options: ['Sol', 'Lá', 'Si'], answer: 2, explanation: 'A partir do Sol na 2ª linha: Lá no 2º espaço, Si na 3ª linha.' },
    ],
    card: { front: 'Onde se escrevem as claves de Sol, Dó e Fá no hinário?', back: 'Sol na 2ª linha, Dó na 3ª e Fá na 4ª.' },
  },
];
