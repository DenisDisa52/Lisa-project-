import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Exercise, UserSettings, GeneratedWorkout, WorkoutHistoryItem } from '../types';

interface AppState {
  exercises: Exercise[];
  settings: UserSettings;
  currentWorkout: GeneratedWorkout | null;
  workoutHistory: WorkoutHistoryItem[];
  isLoading: boolean;
  
  // Actions
  setExercises: (exercises: Exercise[]) => void;
  updateSettings: (settings: Partial<UserSettings>) => void;
  setCurrentWorkout: (workout: GeneratedWorkout | null) => void;
  addWorkoutToHistory: (workout: GeneratedWorkout) => void;
  setLoading: (loading: boolean) => void;
  fetchExercises: () => Promise<void>;
}

const defaultSettings: UserSettings = {
  goal: 'muscle',
  level: 'beginner',
  time: 20,
  equipment: 'none',
  state: 'energetic',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      exercises: [],
      settings: defaultSettings,
      currentWorkout: null,
      workoutHistory: [],
      isLoading: false,

      setExercises: (exercises) => set({ exercises }),

      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      setCurrentWorkout: (workout) => set({ currentWorkout: workout }),

      addWorkoutToHistory: (workout) =>
        set((state) => ({
          workoutHistory: [
            {
              id: workout.id,
              completedAt: new Date().toISOString(),
              goal: workout.goal,
              exerciseCount: workout.sections.reduce(
                (sum, section) => sum + section.exercises.length,
                0
              ),
              sections: workout.sections,
            },
            ...state.workoutHistory,
          ],
          currentWorkout: null,
        })),

      setLoading: (loading) => set({ isLoading: loading }),

      fetchExercises: async () => {
        set({ isLoading: true });
        try {
          // Try to fetch from backend first
          const response = await fetch('http://localhost:8000/api/exercises');
          if (response.ok) {
            const data = await response.json();
            set({ exercises: data.exercises });
            return;
          }
        } catch (error) {
          console.log('Backend not available, using offline mode');
        }
        
        // Fallback to local storage (already handled by persist)
        // If no exercises in store, we'll use empty array
        set({ isLoading: false });
      },
    }),
    {
      name: 'trainix-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        exercises: state.exercises,
        settings: state.settings,
        workoutHistory: state.workoutHistory,
      }),
    }
  )
);
