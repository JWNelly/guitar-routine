export interface Exercise {
  id: string;
  name: string;
  category: string;
  expectedDuration: number;
  referenceLink: string;
  backingTrackPath: string;
  description: string;
  required: boolean;
  createdAt: number;
}

export interface CategoryCount {
  category: string;
  count: number;
}

export interface RoutineConfig {
  categoryCounts: CategoryCount[];
}

export interface SessionExerciseLog {
  exerciseId: string;
  exerciseName: string;
  durationMinutes: number;
}

export interface Session {
  id: string;
  date: string;
  startedAt: number;
  totalDurationMinutes: number;
  exercises: SessionExerciseLog[];
}

export const STORAGE_KEYS = {
  EXERCISES: 'gr_exercises',
  SESSIONS: 'gr_sessions',
} as const;
