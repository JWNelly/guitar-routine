import type { Exercise } from '../../types';
import { ExerciseCard } from './ExerciseCard';

interface Props {
  exercises: Exercise[];
  onEdit: (e: Exercise) => void;
  onDelete: (id: string) => void;
}

export function ExerciseList({ exercises, onEdit, onDelete }: Props) {
  if (exercises.length === 0) {
    return (
      <div className="text-center py-16 text-zinc-500">
        <div className="text-5xl mb-4">🎸</div>
        <p className="text-lg font-medium text-zinc-400">No exercises yet</p>
        <p className="text-sm mt-1">Add your first exercise to get started</p>
      </div>
    );
  }

  const categories = [...new Set(exercises.map(e => e.category))].sort();

  return (
    <div className="space-y-6">
      {categories.map(cat => (
        <div key={cat}>
          <h3 className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-3">{cat}</h3>
          <div className="space-y-3">
            {exercises.filter(e => e.category === cat).map(exercise => (
              <ExerciseCard key={exercise.id} exercise={exercise} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
