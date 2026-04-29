import type { Exercise, RoutineConfig, CategoryCount } from '../../types';

interface Props {
  exercises: Exercise[];
  config: RoutineConfig;
  onChange: (config: RoutineConfig) => void;
  onGenerate: () => void;
}

export function ConfigureStep({ exercises, config, onChange, onGenerate }: Props) {
  const required = exercises.filter(e => e.required);
  const optional = exercises.filter(e => !e.required);
  const categories = [...new Set(optional.map(e => e.category))].sort();

  function setCount(category: string, count: number) {
    const existing = config.categoryCounts.find(c => c.category === category);
    let updated: CategoryCount[];
    if (existing) {
      updated = config.categoryCounts.map(c => c.category === category ? { ...c, count } : c);
    } else {
      updated = [...config.categoryCounts, { category, count }];
    }
    onChange({ ...config, categoryCounts: updated });
  }

  function getCount(category: string): number {
    return config.categoryCounts.find(c => c.category === category)?.count ?? 0;
  }

  function availableInCategory(category: string): number {
    return optional.filter(e => e.category === category).length;
  }

  const totalSelected = config.categoryCounts.reduce((sum, c) => sum + c.count, 0) + required.length;

  if (exercises.length === 0) {
    return (
      <div className="text-center py-16 text-zinc-500">
        <div className="text-5xl mb-4">🎸</div>
        <p className="text-zinc-400 font-medium">No exercises yet</p>
        <p className="text-sm mt-1">Add some exercises on the Exercises tab first</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-zinc-100 mb-1">Configure Routine</h2>
        <p className="text-zinc-500 text-sm">Choose how many exercises to include from each category</p>
      </div>

      {required.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
          <p className="text-amber-400 text-sm font-medium">
            {required.length} required exercise{required.length !== 1 ? 's' : ''} will always be included
          </p>
          <ul className="mt-2 space-y-1">
            {required.map(e => (
              <li key={e.id} className="text-zinc-300 text-sm flex items-center gap-2">
                <span className="text-amber-500">•</span> {e.name}
                <span className="text-zinc-500 text-xs">({e.expectedDuration} min)</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {categories.length > 0 ? (
        <div className="space-y-4">
          <h3 className="text-zinc-300 text-sm font-semibold uppercase tracking-wider">Optional Exercises by Category</h3>
          {categories.map(cat => {
            const available = availableInCategory(cat);
            const count = getCount(cat);
            return (
              <div key={cat} className="bg-zinc-800 border border-zinc-700 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-zinc-100 font-medium">{cat}</span>
                    <span className="text-zinc-500 text-xs ml-2">{available} available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setCount(cat, Math.max(0, count - 1))}
                      className="w-7 h-7 bg-zinc-700 hover:bg-zinc-600 text-zinc-200 rounded-lg font-bold transition-colors"
                    >−</button>
                    <span className="text-amber-400 font-bold w-4 text-center">{count}</span>
                    <button
                      onClick={() => setCount(cat, Math.min(available, count + 1))}
                      className="w-7 h-7 bg-zinc-700 hover:bg-zinc-600 text-zinc-200 rounded-lg font-bold transition-colors"
                    >+</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-zinc-500 text-sm">No optional exercises yet — all exercises are marked as required.</p>
      )}

      <div className="pt-2">
        <p className="text-zinc-400 text-sm mb-3">
          Total: <span className="text-amber-400 font-semibold">{totalSelected}</span> exercise{totalSelected !== 1 ? 's' : ''}
        </p>
        <button
          onClick={onGenerate}
          disabled={totalSelected === 0}
          className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-700 disabled:text-zinc-500 text-zinc-900 font-semibold py-3 rounded-xl transition-colors"
        >
          Generate Routine
        </button>
      </div>
    </div>
  );
}
