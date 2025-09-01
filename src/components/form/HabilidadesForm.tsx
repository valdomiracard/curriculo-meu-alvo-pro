import { useContext, useState } from "react";
import { CurriculoContext } from "../../context/CurriculoContext";
import type { Habilidade, NivelHabilidade } from "../../types";
import { BotaoAdicionar } from "../ui/BotaoAdicionar";
import { InputControlado } from "../ui/InputControlado";
import { v4 as uuidv4 } from "uuid";

export const HabilidadesForm = () => {
  const context = useContext(CurriculoContext);
  if (!context) return null;

  const { curriculo, setCurriculo } = context;

  const [nome, setNome] = useState("");
  const [nivel, setNivel] = useState<NivelHabilidade>("Básico");

  const adicionarHabilidade = () => {
    if (!nome.trim()) return;

    const novaHabilidade: Habilidade = {
      id: uuidv4(),
      nome,
      nivel,
    };

    setCurriculo({
      ...curriculo,
      habilidades: [...curriculo.habilidades, novaHabilidade],
    });

    // Limpa os campos
    setNome("");
    setNivel("Básico");
  };

  const removerHabilidade = (id: string) => {
    setCurriculo({
      ...curriculo,
      habilidades: curriculo.habilidades.filter((h) => h.id !== id),
    });
  };

  return (
    <div className="p-4 border-b">
      <h2 className="text-xl font-bold mb-2">Habilidades</h2>

      <InputControlado
        value={nome}
        onChange={setNome}
        placeholder="Nome da habilidade"
      />

      <select
        className="w-full border p-2 rounded mb-2"
        value={nivel}
        onChange={(e) => setNivel(e.target.value as NivelHabilidade)}
      >
        <option value="Básico">Básico</option>
        <option value="Intermediário">Intermediário</option>
        <option value="Avançado">Avançado</option>
      </select>

      <BotaoAdicionar onClick={adicionarHabilidade} label="Adicionar Habilidade" />

      <ul className="mt-2 list-disc ml-6">
        {curriculo.habilidades.map((h) => (
          <li key={h.id} className="flex justify-between items-center mb-1">
            {h.nome} ({h.nivel})
            <button
              onClick={() => removerHabilidade(h.id)}
              className="text-red-500 hover:text-red-700 ml-2"
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
