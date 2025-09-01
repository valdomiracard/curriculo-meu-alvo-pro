export interface DadosPessoais {
  nome: string;
  email: string;
  telefone: string;
  linkedin: string;
  resumo: string;
}

export type NivelHabilidade = "Básico" | "Intermediário" | "Avançado";

export interface Habilidade {
  id: string;
  nome: string;
  nivel: NivelHabilidade;
}

export interface Experiencia {
  id: string;
  empresa: string;
  cargo: string;
  periodo: string;
  descricao: string;
  trabalhoAtual: boolean;
}

export interface Curriculo {
  dadosPessoais: DadosPessoais;
  habilidades: Habilidade[];
  experiencias: Experiencia[];
}
