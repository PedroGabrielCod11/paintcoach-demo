'use client';

import Link from 'next/link';
import { useAppState } from '@/lib/useAppState';
import { RESULTS_BY_SCENARIO } from '@/lib/mockData';

export default function ResultPage() {
  const { state, reset, mounted } = useAppState();

  if (!mounted) return null;

  if (!state.image || !state.scenario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-white mb-4">Redirecionando...</p>
          <Link href="/upload" className="text-amber-400">
            Voltar para upload
          </Link>
        </div>
      </div>
    );
  }

  const result = RESULTS_BY_SCENARIO[state.scenario];
  const avgScore = Math.round(result.scores.reduce((sum, s) => sum + s.value, 0) / result.scores.length);

  const handleStartOver = () => {
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Resultado Final</h1>
          <p className="text-slate-400">Passo 4 de 4: Análise completa da sua obra</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Image Preview */}
          <div className="md:col-span-1">
            <div className="sticky top-4">
              <img
                src={state.image}
                alt="Sua obra"
                className="w-full rounded-lg shadow-lg mb-4"
              />
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg p-6 text-center">
                <p className="text-slate-900 text-sm font-semibold mb-1">Score Geral</p>
                <p className="text-4xl font-bold text-white">{avgScore}%</p>
              </div>
            </div>
          </div>

          {/* Scores */}
          <div className="md:col-span-2">
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-white mb-6">Análise Técnica</h2>

              <div className="space-y-5">
                {result.scores.map((score, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">{score.label}</span>
                      <span className="text-amber-400 font-bold">{score.value}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                      <div
                        className={`${score.color} h-3 rounded-full transition-all duration-500`}
                        style={{ width: `${score.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Adjustments */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
              <h2 className="text-xl font-bold text-white mb-4">📋 Ajustes Finais Recomendados</h2>
              <ul className="space-y-3">
                {result.adjustments.map((adjustment, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 bg-slate-700/50 rounded p-3"
                  >
                    <span className="text-amber-400 font-bold flex-shrink-0">{idx + 1}.</span>
                    <span className="text-slate-300">{adjustment}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-green-900/30 to-green-800/20 border border-green-700 rounded-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-green-300 mb-3">✨ Parabéns!</h3>
          <p className="text-slate-300 mb-4">
            Você completou o fluxo de análise do Paint Coach. Agora você tem um plano estruturado
            e feedback objetivo para melhorar sua obra.
          </p>
          <p className="text-slate-400 text-sm">
            <strong>Próximos passos recomendados:</strong> Aplique os ajustes sugeridos, faça novos
            checkpoints e compare o progresso.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Link
            href="/"
            onClick={handleStartOver}
            className="flex-1 py-4 px-6 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg text-center transition-all"
          >
            ← Voltar ao Início
          </Link>
          <button
            onClick={handleStartOver}
            className="flex-1 py-4 px-6 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105"
          >
            🚀 Analisar Nova Obra
          </button>
        </div>
      </div>
    </div>
  );
}
