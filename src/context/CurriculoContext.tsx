import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { Curriculo } from "../types";

interface CurriculoContextProps {
  curriculo: Curriculo;
  setCurriculo: React.Dispatch<React.SetStateAction<Curriculo>>;
}

export const CurriculoContext = createContext<CurriculoContextProps | undefined>(undefined);

export const CurriculoProvider = ({ children }: { children: ReactNode }) => {
  const [curriculo, setCurriculo] = useState<Curriculo>({
    dadosPessoais: { nome: "", email: "", telefone: "", linkedin: "", resumo: "" },
    habilidades: [],
    experiencias: [],
  });

  return (
    <CurriculoContext.Provider value={{ curriculo, setCurriculo }}>
      {children}
    </CurriculoContext.Provider>
  );
};
