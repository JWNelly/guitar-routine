import type { SessionExerciseLog } from '../../types';

interface Props {
  logs: SessionExerciseLog[];
  onLog: () => void;
  onNewSession: () => void;
}

export function SessionComplete({ logs, onLog, onNewSession }: Props) {
  const totalMinutes = logs.reduce((sum, l) => sum + l.durationMinutes, 0);

  return (
    <div className="space-y-6 text-center">
      <div>
        <div className="text-5xl mb-3">🎸</div>
        <h2 className="text-2xl font-bold text-zinc-100">Session Complete!</h2>
        <p className="text-zinc-400 mt-1">
          {logs.length} exercise{logs.length !== 1 ? 's' : ''} · {Math.round(totalMinutes)} min
        </p>
      </div>

      <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 text-left space-y-2">
        {logs.map((log, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <span className="text-zinc-300">{log.exerciseName}</span>
            <span className="text-zinc-500">{Math.round(log.durationMinutes * 10) / 10} min</span>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={onLog}
          className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold py-3 rounded-xl transition-colors"
        >
          Log Session
        </button>
        <button
          onClick={onNewSession}
          className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-zinc-200 py-3 rounded-xl transition-colors"
        >
          New Session
        </button>
      </div>
    </div>
  );
}
