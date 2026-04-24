export interface Exercise {
  id: number;
  name: string;
  description: string | null;
  image_url: string | null;
  muscle_group: string;
  difficulty: 'beginner' | 'intermediate' | 'pro';
  equipment: 'none' | 'dumbbells' | 'gym';
  is_high_load: boolean;
}

export interface GeneratedExercise extends Exercise {
  sets?: number;
  reps?: number;
  duration?: number; // seconds
  restTime?: number; // seconds
}

export interface WorkoutSection {
  title: string;
  exercises: GeneratedExercise[];
}

export interface GeneratedWorkout {
  id: string;
  createdAt: string;
  goal: string;
  level: string;
  time: number;
  equipment: string;
  state: string;
  sections: WorkoutSection[];
}

export interface WorkoutHistoryItem {
  id: string;
  completedAt: string;
  goal: string;
  exerciseCount: number;
  sections: WorkoutSection[];
}

export type UserSettings = {
  goal: 'weight_loss' | 'muscle' | 'tone';
  level: 'beginner' | 'intermediate' | 'pro';
  time: number;
  equipment: 'none' | 'dumbbells' | 'gym';
  state: 'energetic' | 'tired';
};
