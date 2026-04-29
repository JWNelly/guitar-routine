import { useMemo } from 'react';
import type { Exercise } from '../types';
import { STORAGE_KEYS } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useExercises() {
  const [exercises, setExercises] = useLocalStorage<Exercise[]>(STORAGE_KEYS.EXERCISES, []);

  function addExercise(data: Omit<Exercise, 'id' | 'createdAt'>) {
    const exercise: Exercise = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setExercises(prev => [...prev, exercise]);
  }

  function updateExercise(id: string, patch: Partial<Exercise>) {
    setExercises(prev => prev.map(e => (e.id === id ? { ...e, ...patch } : e)));
  }

  function deleteExercise(id: string) {
    setExercises(prev => prev.filter(e => e.id !== id));
  }

  const categories = useMemo(() => {
    const cats = new Set(exercises.map(e => e.category).filter(Boolean));
    return Array.from(cats).sort();
  }, [exercises]);

  return { exercises, addExercise, updateExercise, deleteExercise, categories };
}
