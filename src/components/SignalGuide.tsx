import React, { useState } from 'react';
import { Search, Compass, BookOpen, AlertCircle, HelpCircle, Award, Volume2, Sparkles, RefreshCw } from 'lucide-react';
import { HAND_SIGNALS, SLANG_DICTIONARY } from '../data';

export default function SignalGuide() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab ] = useState<'signals' | 'slang' | 'trainer'>('signals');

  // Interactive Trainer State
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Filter signals
  const filteredSignals = HAND_SIGNALS.filter(sig =>
    sig.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sig.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Simple quiz generator
  const quizQuestions = [
    {
      question: "Qual gesto de mão deves repetir para apanhar um candongueiro em direção à Baixa de Luanda (Mutamba)?",
      options: [
        "Cruzar os dedos indicador e médio para formar o sinal de sorte 🤞",
        "Apontar o dedo indicador repetidamente em direção ao chão 👇",
        "Levantar a mão bem alto, apontando para cima ou acenando em círculo ☝️"
      ],
      correctIndex: 1,
      hint: "Baixa significa uma área geograficamente mais baixa, ligada à linha costeira de Luanda."
    },
    {
      question: "Estás dentro do candongueiro e chegaste à tua paragem. Como avisas o cobrador de forma imediata?",
      options: [
        "Gritar 'Para o carro imediatamente!' com toda a força",
        "Dar uma piscadela de olhos ao motorista pelo retrovisor",
        "Bater com moedas, chaves ou nós dos dedos na janela ou no teto de metal: 'O chapa tá a subir' 👇"
      ],
      correctIndex: 2,
      hint: "Este clássico sinal sonoro funciona como a campainha integrada de pedido de paragem."
    },
    {
      question: "Que gesto representa o táxi da rota do Mercado de São Paulo?",
      options: [
        "Acenar com os dedos indicador e médio em movimento de caminhada ✌️",
        "Cruzar os dedos para formar um símbolo que representa uma cruz de Santo 🤞",
        "Apontar os dois dedos para a frente como postes paralelos"
      ],
      correctIndex: 1,
      hint: "Faz alusão à tradicional devoção religiosa dedicada ao Santo Padroeiro."
    }
  ];

  const handleAnswerSubmit = (optionIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionIndex.toString());
    if (optionIndex === quizQuestions[quizIndex].correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(quizIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="flex-1 flex flex-col pb-10">
      
      {/* Dynamic Header */}
      <div className="bg-slate-900 text-white px-5 py-6 shrink-0 border-b border-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">🇦🇴</span>
          <span className="text-[10px] tracking-wider uppercase font-bold text-blue-400">Masterclass de Tradições de Luanda</span>
        </div>
        <h2 className="text-xl font-extrabold font-display leading-tight">Gestos e Calão</h2>
        <p className="text-[11px] text-slate-400 font-sans mt-0.5 max-w-sm leading-relaxed">
          O código das ruas de Luanda escreve-se em movimento. As paragens pedem-se com as mãos, as saídas exigem ritmo.
        </p>

        {/* Tab filters */}
        <div className="flex bg-slate-800 p-1.5 rounded-xl mt-4">
          <button
            onClick={() => setActiveTab('signals')}
            className={`flex-1 py-1 px-2.5 rounded-base text-xs font-bold transition-all ${
              activeTab === 'signals'
                ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-202'
            }`}
          >
            Gestos
          </button>
          <button
            onClick={() => setActiveTab('slang')}
            className={`flex-1 py-1 px-2.5 rounded-base text-xs font-bold transition-all ${
              activeTab === 'slang'
                ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-202'
            }`}
          >
            Glossário
          </button>
          <button
            onClick={() => setActiveTab('trainer')}
            className={`flex-1 py-1 px-2.5 rounded-base text-xs font-bold transition-all ${
              activeTab === 'trainer'
                ? 'bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-202'
            }`}
          >
            Quiz de Rua
          </button>
        </div>
      </div>

      {/* Main Body */}
      {activeTab === 'signals' && (
        <div className="px-5 mt-5 space-y-4">
          
          {/* Search box overlay */}
          <div className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm flex items-center gap-2">
            <Search size={16} className="text-slate-400" />
            <input
              id="input-signal-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-xs focus:outline-none placeholder-slate-400 text-slate-700 font-semibold"
              placeholder="Filtrar por paragem ou destino (Ex: Mutamba...)"
            />
          </div>

          {/* List layout of Signals */}
          <div className="space-y-4">
            {filteredSignals.map((sig) => (
              <div
                key={sig.id}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3.5 relative overflow-hidden"
              >
                {/* Abstract corner backdrop indicator */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50/40 rounded-bl-[2.5rem] flex items-center justify-center">
                  <span className="text-2xl pt-1.5 pl-1.5">{sig.iconSvg}</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-primary tracking-wider font-display">
                    {sig.destination}
                  </span>
                  <h3 className="text-base font-bold text-slate-800 font-display mt-0.5">
                    {sig.name}
                  </h3>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <p className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">O Gesto de Mão</p>
                  <p className="text-xs font-medium text-slate-700 leading-relaxed">{sig.gesture}</p>
                </div>

                <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                  {sig.description}
                </p>

                <div className="border-t border-slate-100 pt-3.5 flex justify-between items-center bg-blue-50/20 px-3 py-2 rounded-xl">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5">Frase Útil de Viagem</span>
                    <span className="text-xs font-mono font-bold text-[#005a3c] block">{sig.slangPhrase}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase font-bold text-slate-400 block mb-0.5">Significado / Tradução</span>
                    <span className="text-[10px] font-sans text-slate-500 italic block">{sig.slangTranslation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'slang' && (
        <div className="px-5 mt-5 space-y-4">
          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex gap-3">
            <AlertCircle size={18} className="text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
              O vocabulário das ruas de Luanda possui ricas metáforas e humor histórico. Fala como os locais para que o cobrador te trate por 'Chefe'.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-sm overflow-hidden">
            {SLANG_DICTIONARY.map((sl, idx) => (
              <div key={idx} className="p-4 hover:bg-slate-50/30 transition-colors">
                <span className="text-sm font-extrabold text-[#003ec7] font-display flex items-center gap-1.5">
                  <BookOpen size={14} className="text-[#0052ff]" />
                  {sl.term}
                </span>
                <p className="text-xs text-slate-600 font-sans leading-relaxed mt-1">{sl.definition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'trainer' && (
        <div className="px-5 mt-5">
          {showResult ? (
            /* Result Panel */
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center space-y-4">
              <div className="w-16 h-16 bg-blue-50 text-primary mx-auto rounded-full flex items-center justify-center text-3xl animate-bounce">
                👑
              </div>
              <div>
                <h3 className="text-lg font-bold font-display text-slate-800">Quiz de Candongueiros Concluído!</h3>
                <p className="text-xs text-slate-500 mt-0.5 font-sans">Aprimoraste a tua credibilidade no trânsito das ruas.</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl max-w-xxs mx-auto inline-block border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">A TUA PONTUAÇÃO</span>
                <span className="text-3xl font-extrabold text-primary tracking-tight block">
                  {score} / {quizQuestions.length}
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed font-sans px-4">
                {score === quizQuestions.length
                  ? "Excelente! Estás pronto para mandar parar candongueiros sozinho em Viana, gritar 'Encosta ali' e chegar à baixa de Luanda sem demoras."
                  : "Bom início! Dedica mais algum tempo a ler o manual de Gestos, e depois repete o Quiz de Rua para ganhares o título de mestre."}
              </p>

              <button
                id="btn-retry-quiz"
                onClick={handleResetQuiz}
                className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br py-3 rounded-xl text-white text-xs font-bold transition-all shadow-md mt-4 cursor-pointer"
              >
                Reiniciar o Quiz de Rua
              </button>
            </div>
          ) : (
            /* Question Layout */
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] bg-blue-50 text-primary px-2 py-0.5 rounded-full font-bold">
                  PERGUNTA {quizIndex + 1} DE {quizQuestions.length}
                </span>
                <span className="text-xs font-bold font-mono text-slate-400">Pontuação: {score}</span>
              </div>

              <h3 className="text-sm font-bold text-slate-800 leading-relaxed font-display">
                {quizQuestions[quizIndex].question}
              </h3>

              <div className="space-y-2 pt-2">
                {quizQuestions[quizIndex].options.map((opt, oIdx) => {
                  const isSelected = selectedAnswer !== null && selectedAnswer === oIdx.toString();
                  const isCorrect = oIdx === quizQuestions[quizIndex].correctIndex;
                  
                  let optStyle = "border-slate-100 hover:bg-slate-50 text-slate-700";
                  if (selectedAnswer !== null) {
                    if (isCorrect) {
                      optStyle = "bg-green-50 border-green-300 text-green-800";
                    } else if (isSelected) {
                      optStyle = "bg-red-50 border-red-300 text-red-800";
                    } else {
                      optStyle = "opacity-60 border-slate-50";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleAnswerSubmit(oIdx)}
                      disabled={selectedAnswer !== null}
                      className={`w-full p-3 text-left text-xs font-bold rounded-xl border transition-all cursor-pointer ${optStyle}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-100 mt-4">
                  <span className="text-[10px] uppercase font-bold text-blue-800 block mb-0.5">Dica do Cobrador</span>
                  <span className="text-xs text-slate-600 font-sans leading-relaxed block">{quizQuestions[quizIndex].hint}</span>
                  
                  <button
                    id="btn-next-question"
                    onClick={handleNextQuestion}
                    className="w-full bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br text-white py-2.5 rounded-lg text-xs font-bold text-center mt-3.5 transition-all cursor-pointer"
                  >
                    {quizIndex < quizQuestions.length - 1 ? 'Próxima Pergunta' : 'Ver Resultados'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
