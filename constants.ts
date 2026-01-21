import { Shield, HardHat, Heart, Users, Lightbulb, TrendingUp } from 'lucide-react';

// Theme Colors Configuration
export const THEME = {
  primary: 'green-700',
  secondary: 'green-500',
  accent: 'green-50',
  text: 'slate-800',
  white: 'white'
};

export interface Proposal {
  id: number;
  title: string;
  description: string;
  icon: any;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  year: string;
}

export const PROPOSALS: Proposal[] = [
  {
    id: 1,
    title: "Saúde Mental em Foco",
    description: "Implementação de palestras trimestrais e canal de apoio psicológico confidencial para colaboradores.",
    icon: Heart
  },
  {
    id: 2,
    title: "EPIs Modernos",
    description: "Revisão completa dos EPIs atuais e testes com novos materiais mais confortáveis e seguros.",
    icon: HardHat
  },
  {
    id: 3,
    title: "Fiscalização Ativa",
    description: "Rondas semanais colaborativas para identificar riscos antes que se tornem acidentes.",
    icon: Shield
  },
  {
    id: 4,
    title: "Treinamento Dinâmico",
    description: "Fim das palestras chatas. Workshops práticos e gamificados sobre segurança do trabalho.",
    icon: Lightbulb
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 1,
    title: "SIPAT Inovadora",
    description: "Organização da SIPAT com recorde de participação e brindes úteis para o dia a dia.",
    year: "2023"
  },
  {
    id: 2,
    title: "Higienização Total",
    description: "Implementação de rigorosos protocolos de limpeza e higienização dos ambientes de trabalho para garantir a saúde de todos.",
    year: "2024"
  },
  {
    id: 3,
    title: "Campanha contra Assédio",
    description: "Liderança em palestras e criação de materiais educativos para prevenção e combate ao assédio no ambiente de trabalho.",
    year: "2025"
  }
];

export const CANDIDATE_INFO = {
  name: "Claudiomara Higino",
  number: "",
  slogan: "Segurança se faz com Atitude e Compromisso",
  role: "Candidata à CIPA 2026",
  bio: "Eu sou a Claudiomara Higino, estou na Amazonas Energia desde 2002, sou formada em Administração e possuo uma vasta experiência em processos de treinamentos, capacitações e contratações."
};

// System instruction for the AI Chat
export const AI_SYSTEM_INSTRUCTION = `
Você é uma assistente virtual da campanha de Claudiomara Higino para a CIPA 2026.
Seu tom é profissional, amigável, motivador e focado em segurança do trabalho.

Informações da Candidata:
- Nome: Claudiomara Higino
- Empresa: Amazonas Energia (desde 2002)
- Formação: Administração
- Experiência: Vasta experiência em treinamentos, capacitações e contratações.
- Dias da Votação: 22/01/2026 a 23/01/2026

Responda dúvidas sobre as propostas dela:
1. Saúde Mental (apoio psicológico).
2. Melhores EPIs (conforto e segurança).
3. Fiscalização preventiva.
4. Treinamentos dinâmicos.

Caso perguntem sobre número, esclareça que a votação é feita pelo NOME da candidata: Claudiomara Higino.
Sempre termine as respostas pedindo o voto e dizendo "Conte comigo para uma empresa mais segura!".
Responda sempre em Português do Brasil.
`;