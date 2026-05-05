'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/useAppState';
import { MEDIUMS, LEVELS, SCENARIOS } from '@/lib/mockData';
import { Medium, Level, Scenario } from '@/lib/types';

export default function UploadPage() {
  const router = useRouter();
  const { state, updateState, mounted } = useAppState();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(state.image);
  const [selectedMedium, setSelectedMedium] = useState<Medium | null>(state.medium);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(state.level);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(state.scenario);

  if (!mounted) return null;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        setPreview(imageData);
        updateState({ image: imageData });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContinue = () => {
    if (!preview || !selectedMedium || !selectedLevel || !selectedScenario) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    updateState({
      medium: selectedMedium,
      level: selectedLevel,
      scenario: selectedScenario,
    });

    router.push('/plan');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-amber-400 hover:text-amber-300 mb-4 inline-block">
            ← Voltar
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Envie sua Obra</h1>
          <p className="text-slate-400">Passo 1 de 4: Configure sua pintura</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-amber-400 hover:bg-slate-800/30 transition-all"
            >
              {preview ? (
                <div className="space-y-4">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="text-amber-400 hover:text-amber-300 text-sm"
                  >
                    Trocar imagem
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-5xl">🖼️</div>
                  <div>
                    <p className="text-white font-semibold mb-2">
                      Clique para enviar sua obra
                    </p>
                    <p className="text-slate-400 text-sm">
                      PNG, JPG ou GIF (até 10MB)
                    </p>
                  </div>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Configuration */}
          <div className="space-y-6">
            {/* Medium */}
            <div>
              <label className="block text-white font-semibold mb-3">
                Tipo de Mídia
              </label>
              <div className="space-y-2">
                {(Object.entries(MEDIUMS) as [Medium, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedMedium(key)}
                    className={`w-full p-3 rounded-lg text-left font-medium transition-all ${
                      selectedMedium === key
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Level */}
            <div>
              <label className="block text-white font-semibold mb-3">
                Nível de Dificuldade
              </label>
              <div className="space-y-2">
                {(Object.entries(LEVELS) as [Level, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedLevel(key)}
                    className={`w-full p-3 rounded-lg text-left font-medium transition-all ${
                      selectedLevel === key
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario */}
            <div>
              <label className="block text-white font-semibold mb-3">
                Tipo de Cena
              </label>
              <div className="space-y-2">
                {(Object.entries(SCENARIOS) as [Scenario, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedScenario(key)}
                    className={`w-full p-3 rounded-lg text-left font-medium transition-all ${
                      selectedScenario === key
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="mt-8 flex gap-4">
          <Link
            href="/"
            className="flex-1 py-3 px-6 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg text-center transition-all"
          >
            Cancelar
          </Link>
          <button
            onClick={handleContinue}
            className="flex-1 py-3 px-6 bg-gradient-to-r from-amber-400 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105"
          >
            Continuar →
          </button>
        </div>
      </div>
    </div>
  );
}
