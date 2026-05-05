'use client';

import { useState, useEffect } from 'react';
import { UploadState, Scenario } from './types';

const STORAGE_KEY = 'paintcoach-state';

export function useAppState() {
  const [state, setState] = useState<UploadState>({
    image: null,
    medium: null,
    level: null,
    scenario: null,
  });
  const [mounted, setMounted] = useState(false);

  // Carregar do localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Erro ao carregar estado:', e);
      }
    }
    setMounted(true);
  }, []);

  // Salvar no localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, mounted]);

  const updateState = (updates: Partial<UploadState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const reset = () => {
    setState({
      image: null,
      medium: null,
      level: null,
      scenario: null,
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  return { state, updateState, reset, mounted };
}
