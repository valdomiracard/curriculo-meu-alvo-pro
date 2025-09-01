import { useContext } from "react";
import { CurriculoContext } from "../../context/CurriculoContext";
import { InputControlado } from "../ui/InputControlado";
import { TextareaControlado } from "../ui/TextareaControlado";

export const DadosPessoaisForm = () => {
  const context = useContext(CurriculoContext);
  if (!context) return null;

  const { curriculo, setCurriculo } = context;

  const update = (field: keyof typeof curriculo.dadosPessoais, value: string) => {
    setCurriculo({ ...curriculo, dadosPessoais: { ...curriculo.dadosPessoais, [field]: value } });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Dados Pessoais</h2>
      <InputControlado
        value={curriculo.dadosPessoais.nome}
        onChange={(v) => update("nome", v)}
        placeholder="Nome"
      />
      <InputControlado
        value={curriculo.dadosPessoais.email}
        onChange={(v) => update("email", v)}
        placeholder="Email"
      />
      <InputControlado
        value={curriculo.dadosPessoais.telefone}
        onChange={(v) => update("telefone", v)}
        placeholder="Telefone"
      />
      <InputControlado
        value={curriculo.dadosPessoais.linkedin}
        onChange={(v) => update("linkedin", v)}
        placeholder="LinkedIn"
      />
      <TextareaControlado
        value={curriculo.dadosPessoais.resumo}
        onChange={(v) => update("resumo", v)}
        placeholder="Resumo Profissional"
      />
      <p className="text-sm text-gray-500">
        {curriculo.dadosPessoais.resumo.length}/500 caracteres
      </p>
    </div>
  );
};
