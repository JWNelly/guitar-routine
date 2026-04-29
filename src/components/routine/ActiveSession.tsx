import { useState } from 'react';
import type { Exercise, SessionExerciseLog } from '../../types';
import { useCountdown } from '../../hooks/useCountdown';
import { ProgressBar } from '../shared/ProgressBar';

interface Props {
  routine: Exercise[];
  onComplete: (logs: SessionExerciseLog[]) => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function ActiveSession({ routine, onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [logs, setLogs] = useState<SessionExerciseLog[]>([]);

  const exercise = routine[currentIndex];
  const durationSecs = exercise.expectedDuration * 60;

  function handleExpire() {
    // auto-advance handled by user clicking next
  }

  const { remaining, isRunning, start, pause, reset } = useCountdown(durationSecs, handleExpire);

  const elapsed = Math.round((durationSecs - remaining) / 60 * 10) / 10;

  function advance(next: number) {
    const log: SessionExerciseLog = {
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      durationMinutes: Math.max(0.1, elapsed),
    };
    const newLogs = [...logs, log];

    if (next >= routine.length) {
      onComplete(newLogs);
    } else {
      setLogs(newLogs);
      setCurrentIndex(next);
      reset();
    }
  }

  function copyPath() {
    navigator.clipboard.writeText(exercise.backingTrackPath).catch(() => {});
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm text-zinc-500">
        <span>Exercise {currentIndex + 1} / {routine.length}</span>
        <span>{routine.reduce((s, e) => s + e.expectedDuration, 0)} min total</span>
      </div>

      <ProgressBar value={currentIndex} max={routine.length} />

      <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h2 className="text-xl font-bold text-zinc-100">{exercise.name}</h2>
            {exercise.required && (
              <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full border border-amber-500/30">Required</span>
            )}
          </div>
          <span className="bg-zinc-700 text-zinc-300 text-xs px-2 py-0.5 rounded-full">{exercise.category}</span>
        </div>

        <div className="text-center py-4">
          <div className={`text-6xl font-mono font-bold tabular-nums ${remaining === 0 ? 'text-amber-400' : 'text-zinc-100'}`}>
            {formatTime(remaining)}
          </div>
          {remaining === 0 && <p className="text-amber-400 text-sm mt-2 font-medium">Time's up!</p>}
        </div>

        <div className="flex gap-2 justify-center">
          {!isRunning ? (
            <button onClick={start} className="bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold px-6 py-2 rounded-lg transition-colors">
              {remaining === durationSecs ? '▶ Start' : '▶ Resume'}
            </button>
          ) : (
            <button onClick={pause} className="bg-zinc-700 hover:bg-zinc-600 text-zinc-200 px-6 py-2 rounded-lg transition-colors">
              ⏸ Pause
            </button>
          )}
          <button onClick={reset} className="bg-zinc-700 hover:bg-zinc-600 text-zinc-200 px-4 py-2 rounded-lg transition-colors">
            ↩ Reset
          </button>
        </div>

        {exercise.description && (
          <p className="text-zinc-400 text-sm leading-relaxed border-t border-zinc-700 pt-4">{exercise.description}</p>
        )}

        <div className="flex flex-wrap gap-3 text-sm border-t border-zinc-700 pt-4">
          {exercise.referenceLink && (
            <a href={exercise.referenceLink} target="_blank" rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 underline underline-offset-2">
              Reference ↗
            </a>
          )}
          {exercise.backingTrackPath && (
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="text-xs truncate max-w-[200px]">🎵 {exercise.backingTrackPath.split('/').pop()}</span>
              <button onClick={copyPath} className="text-zinc-500 hover:text-amber-400 text-xs underline underline-offset-2 transition-colors">
                Copy Path
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => { reset(); setCurrentIndex(i => Math.max(0, i - 1)); }}
          disabled={currentIndex === 0}
          className="bg-zinc-700 hover:bg-zinc-600 disabled:opacity-40 disabled:cursor-not-allowed text-zinc-200 px-5 py-2.5 rounded-xl transition-colors"
        >
          ← Prev
        </button>
        <button
          onClick={() => advance(currentIndex + 1)}
          className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold py-2.5 rounded-xl transition-colors"
        >
          {currentIndex === routine.length - 1 ? 'Finish Session ✓' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
