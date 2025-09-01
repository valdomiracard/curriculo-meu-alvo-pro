
// src/App.tsx
import React, { useState } from "react";
import { CurriculoProvider } from "./context/CurriculoContext";
import { DadosPessoaisForm } from "./components/form/DadosPessoaisForm";
import { HabilidadesForm } from "./components/form/HabilidadesForm";
import { ExperienciasForm } from "./components/form/ExperienciasForm";
import { CurriculoPreview } from "./components/preview/CurriculoPreview";
import LandingPage from "./LandingPage";

function App() {
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setStarted(true);
  };

  if (!started) {
    return <LandingPage onStart={handleStart} />;
  }

  return (
    <CurriculoProvider>
      <div className="min-h-screen bg-gray-100 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md px-10 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-wide">
            Currículo
          </h1>
          <button
            className="bg-purple-600 text-white font-medium px-8 py-3 rounded-full shadow hover:bg-purple-700 transition duration-300"
            onClick={() => setStarted(false)}
          >
            Criar Currículo
          </button>
        </header>

        {/* Conteúdo principal */}
        <main className="flex-1 flex justify-center items-start p-10">
          <div className="bg-white shadow-xl rounded-3xl overflow-hidden w-full max-w-7xl flex">
            {/* Lado esquerdo: Formulários */}
            <div className="w-1/2 overflow-auto border-r border-gray-200 p-8 bg-gray-50">
              <DadosPessoaisForm />
              <HabilidadesForm />
              <ExperienciasForm />
            </div>

            {/* Lado direito: Preview */}
            <div className="w-1/2 bg-gray-100 overflow-auto p-8">
              <CurriculoPreview />
            </div>
          </div>
        </main>
      </div>
    </CurriculoProvider>
  );
}

export default App;
