import { Scenario, Feedback, Result, Step } from './types';

export const SCENARIOS: Record<Scenario, string> = {
  sky: 'Céu',
  beach: 'Praia',
  mountain: 'Montanha',
  city: 'Cidade',
};

export const MEDIUMS = {
  acrylic: 'Acrílica',
  watercolor: 'Aquarela',
  pencil: 'Lápis',
};

export const LEVELS = {
  beginner: 'Iniciante',
  intermediate: 'Intermediário',
  advanced: 'Avançado',
};

export const STEPS: Step[] = [
  {
    id: 1,
    title: 'Esboço',
    description: 'Faça um esboço leve com lápis para definir as formas principais',
    tips: [
      'Use linhas leves e soltas',
      'Não pressione muito o lápis',
      'Foque nas proporções gerais',
    ],
    completed: false,
  },
  {
    id: 2,
    title: 'Base de Cores',
    description: 'Aplique as cores base sem detalhes',
    tips: [
      'Use cores mais claras primeiro',
      'Deixe secar completamente',
      'Não se preocupe com perfeição',
    ],
    completed: false,
  },
  {
    id: 3,
    title: 'Sombras',
    description: 'Adicione sombras para criar profundidade',
    tips: [
      'Use cores mais escuras gradualmente',
      'Observe a direção da luz',
      'Misture bem as cores',
    ],
    completed: false,
  },
  {
    id: 4,
    title: 'Detalhes',
    description: 'Adicione detalhes finos e texturas',
    tips: [
      'Use pincéis menores',
      'Trabalhe de cima para baixo',
      'Não exagere nos detalhes',
    ],
    completed: false,
  },
  {
    id: 5,
    title: 'Realces',
    description: 'Adicione realces para brilho e luminosidade',
    tips: [
      'Use cores claras ou branco',
      'Aplique com moderação',
      'Crie pontos focais',
    ],
    completed: false,
  },
  {
    id: 6,
    title: 'Acabamento',
    description: 'Faça ajustes finais e verifique o equilíbrio geral',
    tips: [
      'Afaste-se e observe o todo',
      'Faça pequenos ajustes',
      'Deixe secar completamente',
    ],
    completed: false,
  },
];

export const FEEDBACK_BY_SCENARIO: Record<Scenario, Feedback> = {
  sky: {
    corrections: [
      'Gradiente de cor: o céu deve ser mais azul no topo e mais claro no horizonte',
      'Contraste: aumente o contraste entre as nuvens e o fundo',
      'Suavidade: as bordas das nuvens precisam ser mais suaves e naturais',
    ],
    nextAction: 'Trabalhe no gradiente de cores do céu com transições suaves',
  },
  beach: {
    corrections: [
      'Areia: adicione mais textura e variação de cores na areia',
      'Água: o reflexo da luz na água precisa ser mais evidente',
      'Profundidade: crie mais separação entre primeiro plano e fundo',
    ],
    nextAction: 'Reforce os reflexos da água e a textura da areia',
  },
  mountain: {
    corrections: [
      'Formas: as montanhas precisam de mais definição nas silhuetas',
      'Sombras: use sombras mais profundas para criar volume',
      'Perspectiva: melhore a sensação de distância entre planos',
    ],
    nextAction: 'Trabalhe nas sombras para criar mais volume nas montanhas',
  },
  city: {
    corrections: [
      'Linhas: as linhas dos edifícios devem ser mais precisas',
      'Perspectiva: verifique a perspectiva linear dos edifícios',
      'Iluminação: adicione mais contraste entre luz e sombra nas fachadas',
    ],
    nextAction: 'Corrija a perspectiva e reforce a iluminação dos edifícios',
  },
};

export const RESULTS_BY_SCENARIO: Record<Scenario, Result> = {
  sky: {
    scores: [
      { label: 'Contraste', value: 72, color: 'bg-yellow-500' },
      { label: 'Proporção', value: 85, color: 'bg-green-500' },
      { label: 'Bordas', value: 68, color: 'bg-orange-500' },
      { label: 'Cor', value: 78, color: 'bg-blue-500' },
    ],
    adjustments: [
      'Aumentar o contraste entre nuvens e céu',
      'Suavizar as transições de cor',
      'Adicionar mais detalhes nas nuvens',
      'Verificar a temperatura das cores',
    ],
  },
  beach: {
    scores: [
      { label: 'Contraste', value: 75, color: 'bg-yellow-500' },
      { label: 'Proporção', value: 80, color: 'bg-green-500' },
      { label: 'Bordas', value: 70, color: 'bg-orange-500' },
      { label: 'Cor', value: 82, color: 'bg-blue-500' },
    ],
    adjustments: [
      'Melhorar a textura da areia',
      'Adicionar mais reflexos na água',
      'Aumentar a profundidade da perspectiva',
      'Refinar os detalhes das ondas',
    ],
  },
  mountain: {
    scores: [
      { label: 'Contraste', value: 78, color: 'bg-yellow-500' },
      { label: 'Proporção', value: 82, color: 'bg-green-500' },
      { label: 'Bordas', value: 75, color: 'bg-orange-500' },
      { label: 'Cor', value: 80, color: 'bg-blue-500' },
    ],
    adjustments: [
      'Aprofundar as sombras nas montanhas',
      'Melhorar a definição das silhuetas',
      'Adicionar mais camadas de profundidade',
      'Refinar a textura das encostas',
    ],
  },
  city: {
    scores: [
      { label: 'Contraste', value: 80, color: 'bg-yellow-500' },
      { label: 'Proporção', value: 78, color: 'bg-green-500' },
      { label: 'Bordas', value: 82, color: 'bg-orange-500' },
      { label: 'Cor', value: 76, color: 'bg-blue-500' },
    ],
    adjustments: [
      'Corrigir a perspectiva dos edifícios',
      'Aumentar o contraste nas fachadas',
      'Adicionar mais detalhes arquitetônicos',
      'Melhorar a iluminação urbana',
    ],
  },
};

export const PLAN_DESCRIPTIONS: Record<Scenario, string> = {
  sky: 'Plano para pintar um céu com nuvens, gradientes suaves e iluminação natural',
  beach: 'Plano para pintar uma cena de praia com areia, água e reflexos de luz',
  mountain: 'Plano para pintar montanhas com profundidade, sombras e perspectiva',
  city: 'Plano para pintar uma cena urbana com edifícios, perspectiva linear e iluminação',
};
