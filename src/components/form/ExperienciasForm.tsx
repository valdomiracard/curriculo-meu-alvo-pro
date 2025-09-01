import { useContext, useState } from "react";
import { CurriculoContext } from "../../context/CurriculoContext";
import type { Experiencia } from "../../types";
import { BotaoAdicionar } from "../ui/BotaoAdicionar";
import { InputControlado } from "../ui/InputControlado";
import { TextareaControlado } from "../ui/TextareaControlado";
import { v4 as uuidv4 } from "uuid";

export const ExperienciasForm = () => {
  const context = useContext(CurriculoContext);
  if (!context) return null;

  const { curriculo, setCurriculo } = context;

  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [trabalhoAtual, setTrabalhoAtual] = useState(false);

  const adicionarExperiencia = () => {
    if (!empresa.trim() || !cargo.trim()) return;

    const novaExperiencia: Experiencia = {
      id: uuidv4(),
      empresa,
      cargo,
      periodo,
      descricao,
      trabalhoAtual,
    };

    setCurriculo({
      ...curriculo,
      experiencias: [...curriculo.experiencias, novaExperiencia],
    });

    // Limpa os campos
    setEmpresa("");
    setCargo("");
    setPeriodo("");
    setDescricao("");
    setTrabalhoAtual(false);
  };

  const removerExperiencia = (id: string) => {
    setCurriculo({
      ...curriculo,
      experiencias: curriculo.experiencias.filter((e) => e.id !== id),
    });
  };

  return (
    <div className="p-4 border-b">
      <h2 className="text-xl font-bold mb-2">Experiências</h2>

      <InputControlado value={empresa} onChange={setEmpresa} placeholder="Empresa" />
      <InputControlado value={cargo} onChange={setCargo} placeholder="Cargo" />
      <InputControlado value={periodo} onChange={setPeriodo} placeholder="Período" />
      <TextareaControlado value={descricao} onChange={setDescricao} placeholder="Descrição" />

      <div className="flex items-center mb-2">
        <input
          type="checkbox"
          checked={trabalhoAtual}
          onChange={(e) => setTrabalhoAtual(e.target.checked)}
          id="trabalhoAtual"
          className="mr-2"
        />
        <label htmlFor="trabalhoAtual">Trabalho Atual</label>
      </div>

      <BotaoAdicionar onClick={adicionarExperiencia} label="Adicionar Experiência" />

      <ul className="mt-2 list-disc ml-6">
        {curriculo.experiencias.map((e) => (
          <li key={e.id} className="flex justify-between items-start mb-1">
            <div>
              <strong>{e.cargo}</strong> em {e.empresa} ({e.periodo}) {e.trabalhoAtual && "- Atual"}
              {e.descricao && <p className="text-sm">{e.descricao}</p>}
            </div>
            <button
              onClick={() => removerExperiencia(e.id)}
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
