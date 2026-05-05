'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppState } from '@/lib/useAppState';
import { STEPS, FEEDBACK_BY_SCENARIO } from '@/lib/mockData';

export default function CheckpointPage() {
  const router = useRouter();
  const { state, mounted } = useAppState();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);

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

  const step = STEPS[currentStep];
  const feedback = FEEDBACK_BY_SCENARIO[state.scenario];
  const progress = ((completedSteps.length + (showFeedback ? 1 : 0)) / STEPS.length) * 100;

  const handleCompleteStep = () => {
    setShowFeedback(true);
  };

  const handleNextStep = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      setShowFeedback(false);
    } else {
      // Ir para resultado
      router.push('/result');
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowFeedback(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/plan" className="text-amber-400 hover:text-amber-300 mb-4 inline-block">
            ← Voltar
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Checkpoints</h1>
          <p className="text-slate-400">
            Passo 3 de 4: Etapa {currentStep + 1} de {STEPS.length}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-semibold">Progresso</span>
            <span className="text-amber-400">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-amber-400 to-amber-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Image Preview */}
          <div className="md:col-span-1">
            <div className="sticky top-4">
              <img
                src={state.image}
                alt="Sua obra"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2">
            {/* Step Card */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500 text-slate-900 font-bold text-lg">
                  {step.id}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{step.title}</h2>
                  <p className="text-slate-400">{step.description}</p>
                </div>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
                <h3 className="text-white font-semibold mb-3">💡 Dicas para esta etapa:</h3>
                <ul className="space-y-2">
                  {step.tips.map((tip, idx) => (
                    <li key={idx} className="text-slate-300 flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Feedback Section */}
            {showFeedback && (
              <div className="bg-gradient-to-br from-green-900/30 to-green-800/20 border border-green-700 rounded-lg p-6 mb-6 animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-xl font-bold text-green-300 mb-4">✨ Feedback da Etapa</h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-white font-semibold mb-2">3 Correções Importantes:</h4>
                    <ul className="space-y-2">
                      {feedback.corrections.map((correction, idx) => (
                        <li
                          key={idx}
                          className="text-slate-300 bg-slate-800/50 rounded p-3 flex items-start gap-3"
                        >
                          <span className="text-amber-400 font-bold flex-shrink-0">
                            {idx + 1}.
                          </span>
                          <span>{correction}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-2">📍 Próxima Ação:</h4>
                    <div className="bg-amber-500/20 border border-amber-500 rounded p-3 text-amber-100">
                      {feedback.nextAction}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleNextStep}
                  className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-lg transition-all"
                >
                  {currentStep < STEPS.length - 1 ? 'Próxima Etapa →' : 'Ver Resultado Final →'}
                </button>
              </div>
            )}

            {/* Complete Button */}
            {!showFeedback && (
              <button
                onClick={handleCompleteStep}
                className="w-full py-4 px-6 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105 mb-4"
              >
                ✅ Concluir Etapa
              </button>
            )}

            {/* Navigation */}
            {showFeedback && (
              <div className="flex gap-4">
                <button
                  onClick={handlePreviousStep}
                  disabled={currentStep === 0}
                  className="flex-1 py-3 px-4 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all"
                >
                  ← Etapa Anterior
                </button>
              </div>
            )}

            {/* Steps List */}
            <div className="mt-8">
              <h3 className="text-white font-semibold mb-3">Todas as Etapas:</h3>
              <div className="space-y-2">
                {STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setCurrentStep(idx);
                      setShowFeedback(false);
                    }}
                    className={`w-full text-left p-3 rounded-lg font-medium transition-all ${
                      idx === currentStep
                        ? 'bg-amber-500 text-slate-900'
                        : completedSteps.includes(idx)
                        ? 'bg-green-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {completedSteps.includes(idx) ? '✅' : idx === currentStep ? '▶️' : '○'} {s.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
