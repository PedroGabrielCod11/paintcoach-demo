'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAppState } from '@/lib/useAppState';
import { STEPS, PLAN_DESCRIPTIONS, MEDIUMS, LEVELS } from '@/lib/mockData';

export default function PlanPage() {
  const router = useRouter();
  const { state, mounted } = useAppState();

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

  const handleStartCheckpoints = () => {
    router.push('/checkpoint');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/upload" className="text-amber-400 hover:text-amber-300 mb-4 inline-block">
            ← Voltar
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Seu Plano de Pintura</h1>
          <p className="text-slate-400">Passo 2 de 4: Plano estruturado em 6 etapas</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Image Preview */}
          <div className="md:col-span-1">
            <div className="sticky top-4">
              <img
                src={state.image}
                alt="Sua obra"
                className="w-full rounded-lg shadow-lg"
              />
              <div className="mt-4 bg-slate-800 rounded-lg p-4">
                <p className="text-slate-400 text-sm mb-2">Configuração:</p>
                <div className="space-y-1 text-white text-sm">
                  <p>
                    <span className="text-amber-400">Mídia:</span> {MEDIUMS[state.medium!]}
                  </p>
                  <p>
                    <span className="text-amber-400">Nível:</span> {LEVELS[state.level!]}
                  </p>
                  <p>
                    <span className="text-amber-400">Cena:</span> {state.scenario}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Plan Content */}
          <div className="md:col-span-2">
            {/* Description */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-3">Descrição do Plano</h2>
              <p className="text-slate-300">
                {PLAN_DESCRIPTIONS[state.scenario]}
              </p>
            </div>

            {/* Steps Overview */}
            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-bold text-white">6 Etapas Estruturadas</h2>
              {STEPS.map((step) => (
                <div
                  key={step.id}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-amber-400 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-amber-500 text-slate-900 font-bold">
                        {step.id}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                      <p className="text-slate-400 text-sm mb-2">{step.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {step.tips.map((tip, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded"
                          >
                            💡 {tip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={handleStartCheckpoints}
              className="w-full py-4 px-6 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105"
            >
              ✨ Ir para Checkpoints
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
