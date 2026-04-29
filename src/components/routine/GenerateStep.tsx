import type { Exercise } from '../../types';

interface Props {
  routine: Exercise[];
  onStart: () => void;
  onRegenerate: () => void;
  onBack: () => void;
}

export function GenerateStep({ routine, onStart, onRegenerate, onBack }: Props) {
  const totalMinutes = routine.reduce((sum, e) => sum + e.expectedDuration, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-zinc-100 mb-1">Your Routine</h2>
        <p className="text-zinc-500 text-sm">
          {routine.length} exercise{routine.length !== 1 ? 's' : ''} · ~{totalMinutes} min
        </p>
      </div>

      <ol className="space-y-3">
        {routine.map((exercise, i) => (
          <li key={exercise.id} className="flex items-start gap-3 bg-zinc-800 border border-zinc-700 rounded-xl p-4">
            <span className="text-amber-500 font-bold text-sm mt-0.5 w-5 shrink-0">{i + 1}.</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-zinc-100 font-medium">{exercise.name}</span>
                {exercise.required && (
                  <span className="bg-amber-500/20 text-amber-400 text-xs px-1.5 py-0.5 rounded border border-amber-500/30">Required</span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-zinc-700 text-zinc-300 text-xs px-2 py-0.5 rounded-full">{exercise.category}</span>
                <span className="text-zinc-500 text-xs">{exercise.expectedDuration} min</span>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex gap-3">
        <button onClick={onBack} className="bg-zinc-700 hover:bg-zinc-600 text-zinc-200 px-4 py-2.5 rounded-xl transition-colors text-sm">
          ← Back
        </button>
        <button onClick={onRegenerate} className="bg-zinc-700 hover:bg-zinc-600 text-zinc-200 px-4 py-2.5 rounded-xl transition-colors text-sm">
          Regenerate
        </button>
        <button onClick={onStart} className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold py-2.5 rounded-xl transition-colors">
          Start Session
        </button>
      </div>
    </div>
  );
}
