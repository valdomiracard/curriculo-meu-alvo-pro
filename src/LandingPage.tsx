import React from "react";

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gradient-to-b from-purple-50 to-purple-100 dark:from-gray-900 dark:to-gray-800">
      
      {/* Header com box flutuante */}
      <header className="w-full max-w-6xl flex justify-between items-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-2 border-purple-300 dark:border-purple-500 mb-16">
        <h1 className="text-3xl font-extrabold text-purple-700 dark:text-purple-200 tracking-wide ml-6">
          Meu Alvo Pro
        </h1>
        <button
          onClick={onStart}
          className="bg-purple-600 text-white font-semibold px-8 py-3 rounded-2xl shadow-lg hover:bg-purple-700 hover:scale-105 transition duration-300 mr-6"
        >
          Criar Currículo
        </button>
      </header>

      {/* Conteúdo central */}
      <main className="flex-1 flex flex-col justify-center items-center text-center px-6">
        <h2 className="text-4xl font-extrabold text-purple-800 dark:text-purple-200 mb-6">
          Construa seu currículo de forma inteligente!
        </h2>
        <p className="text-xl text-gray-700 dark:text-gray-300 mb-10 max-w-xl">
          Crie um currículo profissional com facilidade e tenha o controle total das suas informações. Comece agora e conquiste suas oportunidades!
        </p>
        <button
          onClick={onStart}
          className="bg-purple-600 text-white text-xl font-bold px-12 py-5 rounded-full shadow-2xl hover:bg-purple-700 hover:scale-105 transition duration-300"
        >
          Criar Currículo
        </button>
      </main>
    </div>
  );
};

export default LandingPage;
