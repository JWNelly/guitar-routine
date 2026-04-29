import type { Exercise } from '../../types';

interface Props {
  exercise: Exercise;
  onEdit: (e: Exercise) => void;
  onDelete: (id: string) => void;
}

export function ExerciseCard({ exercise, onEdit, onDelete }: Props) {
  function copyPath() {
    navigator.clipboard.writeText(exercise.backingTrackPath).catch(() => {});
  }

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-zinc-100 font-semibold text-base">{exercise.name}</h3>
            {exercise.required && (
              <span className="bg-amber-500/20 text-amber-400 text-xs font-medium px-2 py-0.5 rounded-full border border-amber-500/30">
                Required
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="bg-zinc-700 text-zinc-300 text-xs px-2 py-0.5 rounded-full">{exercise.category}</span>
            <span className="text-zinc-500 text-xs">{exercise.expectedDuration} min</span>
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          <button onClick={() => onEdit(exercise)} className="text-zinc-400 hover:text-zinc-100 px-2 py-1 text-xs rounded hover:bg-zinc-700 transition-colors">Edit</button>
          <button onClick={() => onDelete(exercise.id)} className="text-zinc-400 hover:text-red-400 px-2 py-1 text-xs rounded hover:bg-zinc-700 transition-colors">Delete</button>
        </div>
      </div>

      {exercise.description && (
        <p className="text-zinc-400 text-sm leading-relaxed">{exercise.description}</p>
      )}

      <div className="flex flex-wrap gap-2 text-xs">
        {exercise.referenceLink && (
          <a
            href={exercise.referenceLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 underline underline-offset-2"
          >
            Reference ↗
          </a>
        )}
        {exercise.backingTrackPath && (
          <div className="flex items-center gap-1.5 text-zinc-400">
            <span className="truncate max-w-[200px]" title={exercise.backingTrackPath}>
              🎵 {exercise.backingTrackPath.split('/').pop()}
            </span>
            <button
              onClick={copyPath}
              className="text-zinc-500 hover:text-amber-400 underline underline-offset-2 transition-colors"
            >
              Copy Path
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
