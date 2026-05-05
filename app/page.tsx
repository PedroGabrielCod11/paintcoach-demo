'use client';

import Link from 'next/link';
import { useAppState } from '@/lib/useAppState';

export default function Home() {
  const { reset } = useAppState();

  const handleStart = () => {
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Logo/Título */}
        <div className="mb-8">
          <div className="inline-block bg-gradient-to-r from-amber-400 to-amber-600 p-4 rounded-full mb-6">
            <svg
              className="w-16 h-16 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M3 3h2v2H3V3zm4 0h2v2H7V3zm4 0h2v2h-2V3zm4 0h2v2h-2V3zm4 0h2v2h-2V3zM3 7h2v2H3V7zm4 0h2v2H7V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zm4 0h2v2h-2V7zM3 11h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM3 15h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM3 19h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Paint Coach
          </h1>
          <p className="text-xl text-amber-200">
            Melhore suas habilidades de pintura com feedback em tempo real
          </p>
        </div>

        {/* Descrição */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="font-semibold text-white mb-2">Envie sua obra</h3>
              <p className="text-slate-400 text-sm">
                Escolha o tipo de mídia e nível de dificuldade
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="font-semibold text-white mb-2">Receba um plano</h3>
              <p className="text-slate-400 text-sm">
                Plano estruturado em 6 passos personalizados
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">✨</div>
              <h3 className="font-semibold text-white mb-2">Melhore sua obra</h3>
              <p className="text-slate-400 text-sm">
                Feedback objetivo para cada etapa
              </p>
            </div>
          </div>

          <p className="text-slate-300 mb-2">
            Esta é uma <span className="font-semibold text-amber-300">DEMO interativa</span> do Paint Coach.
          </p>
          <p className="text-slate-400 text-sm">
            Explore o fluxo completo: upload → plano → checkpoints → resultado
          </p>
        </div>

        {/* CTA Button */}
        <Link
          href="/upload"
          onClick={handleStart}
          className="inline-block bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-900 font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          🚀 Começar Agora
        </Link>

        {/* Footer */}
        <div className="mt-12 text-slate-400 text-sm">
          <p>
            Esta é uma demonstração com dados mockados. Nenhuma IA real está sendo usada.
          </p>
        </div>
      </div>
    </div>
  );
}
