import { useContext } from "react";
import { CurriculoContext } from "../../context/CurriculoContext";

export const CurriculoPreview = () => {
  const context = useContext(CurriculoContext);
  if (!context) return null;

  const { curriculo } = context;

  return (
    <div className="p-6 bg-gray-50 h-full overflow-auto">
      {/* Container principal com borda e sombra */}
      <div className="bg-white shadow-lg rounded-lg p-4 space-y-6">
        
        {/* Dados Pessoais */}
        <section>
          <h2 className="text-2xl font-bold border-b pb-2 mb-3">Dados Pessoais</h2>
          <p><strong>Nome:</strong> {curriculo.dadosPessoais.nome || "—"}</p>
          <p><strong>Email:</strong> {curriculo.dadosPessoais.email || "—"}</p>
          <p><strong>Telefone:</strong> {curriculo.dadosPessoais.telefone || "—"}</p>
          <p><strong>LinkedIn:</strong> {curriculo.dadosPessoais.linkedin || "—"}</p>
          <p className="mt-2"><strong>Resumo:</strong> {curriculo.dadosPessoais.resumo || "—"}</p>
        </section>

        {/* Habilidades */}
        <section>
          <h2 className="text-2xl font-bold border-b pb-2 mb-3">Habilidades</h2>
          {curriculo.habilidades.length === 0 ? (
            <p className="text-gray-400 italic">— Nenhuma habilidade adicionada —</p>
          ) : (
            <ul className="list-disc ml-6">
              {curriculo.habilidades.map((h) => (
                <li key={h.id}>
                  {h.nome} <span className="text-sm text-gray-500">({h.nivel})</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Experiências */}
        <section>
          <h2 className="text-2xl font-bold border-b pb-2 mb-3">Experiências</h2>
          {curriculo.experiencias.length === 0 ? (
            <p className="text-gray-400 italic">— Nenhuma experiência adicionada —</p>
          ) : (
            curriculo.experiencias.map((exp) => (
              <div key={exp.id} className="mb-4 p-3 border rounded-lg bg-gray-50">
                <p className="font-semibold">{exp.cargo} - {exp.empresa}</p>
                <p className="text-sm text-gray-600">{exp.periodo} {exp.trabalhoAtual && "(Atual)"}</p>
                <p>{exp.descricao}</p>
              </div>
            ))
          )}
        </section>

      </div>
    </div>
  );
};
