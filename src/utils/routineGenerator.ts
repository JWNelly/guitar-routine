import type { Exercise, RoutineConfig } from '../types';

function fisherYatesSample<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

export function generateRoutine(exercises: Exercise[], config: RoutineConfig): Exercise[] {
  const required = exercises.filter(e => e.required);
  const requiredIds = new Set(required.map(e => e.id));

  const optional = config.categoryCounts.flatMap(({ category, count }) => {
    const pool = exercises.filter(e => !requiredIds.has(e.id) && e.category === category);
    return fisherYatesSample(pool, count);
  });

  return [...required, ...optional];
}
