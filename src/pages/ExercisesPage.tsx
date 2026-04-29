import { useState } from 'react';
import type { Exercise } from '../types';
import { useExercises } from '../hooks/useExercises';
import { ExerciseList } from '../components/exercises/ExerciseList';
import { ExerciseForm } from '../components/exercises/ExerciseForm';
import { Modal } from '../components/shared/Modal';

export function ExercisesPage() {
  const { exercises, addExercise, updateExercise, deleteExercise, categories } = useExercises();
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Exercise | null>(null);

  function handleEdit(e: Exercise) {
    setEditTarget(e);
    setShowForm(true);
  }

  function handleClose() {
    setShowForm(false);
    setEditTarget(null);
  }

  function handleSubmit(data: Omit<Exercise, 'id' | 'createdAt'>) {
    if (editTarget) {
      updateExercise(editTarget.id, data);
    } else {
      addExercise(data);
    }
    handleClose();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-zinc-100">Exercises</h1>
          <p className="text-zinc-500 text-sm mt-0.5">{exercises.length} exercise{exercises.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-amber-500 hover:bg-amber-400 text-zinc-900 font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
        >
          + New Exercise
        </button>
      </div>

      <ExerciseList exercises={exercises} onEdit={handleEdit} onDelete={deleteExercise} />

      {showForm && (
        <Modal title={editTarget ? 'Edit Exercise' : 'New Exercise'} onClose={handleClose}>
          <ExerciseForm
            initialValues={editTarget ?? undefined}
            categories={categories}
            onSubmit={handleSubmit}
            onCancel={handleClose}
          />
        </Modal>
      )}
    </div>
  );
}
