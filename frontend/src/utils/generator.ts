import { Exercise, GeneratedExercise, WorkoutSection, GeneratedWorkout } from '../types';

/**
 * Core workout generation algorithm for Trainix.
 * Generates personalized workouts based on user parameters.
 */
export function generateWorkout(
  exercises: Exercise[],
  goal: 'weight_loss' | 'muscle' | 'tone',
  level: 'beginner' | 'intermediate' | 'pro',
  time: number,
  equipment: 'none' | 'dumbbells' | 'gym',
  state: 'energetic' | 'tired',
  recentHistory: Exercise[] = []
): GeneratedWorkout {
  
  // Step 1: Filter by State (if tired, remove high load exercises)
  let filteredExercises = exercises;
  if (state === 'tired') {
    filteredExercises = filteredExercises.filter(ex => !ex.is_high_load);
  }

  // Step 2: Filter by Equipment
  filteredExercises = filteredExercises.filter(ex => {
    if (equipment === 'none') {
      return ex.equipment === 'none';
    }
    if (equipment === 'dumbbells') {
      return ex.equipment === 'none' || ex.equipment === 'dumbbells';
    }
    // gym - allow all
    return true;
  });

  // Step 3: Filter by Level (allow lower difficulty too)
  const difficultyOrder = ['beginner', 'intermediate', 'pro'];
  const maxDifficultyIndex = difficultyOrder.indexOf(level);
  filteredExercises = filteredExercises.filter(ex => {
    const exDifficultyIndex = difficultyOrder.indexOf(ex.difficulty);
    return exDifficultyIndex <= maxDifficultyIndex;
  });

  // Step 4: Filter History (exclude exercises from last 3 days)
  const recentExerciseIds = new Set(recentHistory.map(ex => ex.id));
  filteredExercises = filteredExercises.filter(ex => !recentExerciseIds.has(ex.id));

  // Separate warm-up and cool-down exercises (light, non-high-load)
  const warmUpCandidates = filteredExercises.filter(
    ex => !ex.is_high_load && ex.difficulty === 'beginner'
  );
  const coolDownCandidates = filteredExercises.filter(
    ex => ex.name.toLowerCase().includes('stretch') || 
          ex.name.toLowerCase().includes('pose') ||
          !ex.is_high_load
  );
  
  // Main exercises (everything else that's not warm-up/cool-down specific)
  const mainCandidates = filteredExercises.filter(ex => {
    const isWarmupOrCooldown = 
      ex.name.toLowerCase().includes('jacks') ||
      ex.name.toLowerCase().includes('circles') ||
      ex.name.toLowerCase().includes('knees') ||
      ex.name.toLowerCase().includes('twists') ||
      ex.name.toLowerCase().includes('stretch') ||
      ex.name.toLowerCase().includes('pose');
    return !isWarmupOrCooldown;
  });

  // Helper to pick random items
  const pickRandom = <T>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  };

  // Step 5: Structure the Workout
  
  // Warm-up: Pick 2 light exercises
  const warmUpExercises = pickRandom(warmUpCandidates, 2).map(ex => ({
    ...ex,
    sets: 1,
    reps: 30, // 30 seconds or reps
    restTime: 15,
  }));

  // Calculate how many main exercises fit in the requested time
  // Assume 4 minutes per exercise including rest
  const exercisesCount = Math.max(1, Math.floor(time / 4));
  const mainExercisesRaw = pickRandom(mainCandidates, exercisesCount);
  
  // Assign sets/reps based on Goal
  let sets = 3;
  let reps = 12;
  let duration: number | undefined = undefined;
  let restTime = 60;

  switch (goal) {
    case 'muscle':
      // Muscle: 3 sets of 8-12 reps
      sets = 3;
      reps = Math.floor(Math.random() * 5) + 8; // 8-12
      restTime = 90;
      break;
    case 'tone':
      // Tone: 3 sets of 15 reps
      sets = 3;
      reps = 15;
      restTime = 45;
      break;
    case 'weight_loss':
      // Weight Loss: 4 sets of 45 seconds work / 15 seconds rest
      sets = 4;
      duration = 45;
      restTime = 15;
      break;
  }

  const mainExercises = mainExercisesRaw.map(ex => ({
    ...ex,
    sets,
    reps: goal !== 'weight_loss' ? reps : undefined,
    duration: goal === 'weight_loss' ? duration : undefined,
    restTime,
  }));

  // Cool-down: Pick 1-2 stretching exercises
  const coolDownExercises = pickRandom(coolDownCandidates, 2).map(ex => ({
    ...ex,
    sets: 1,
    duration: 30, // Hold for 30 seconds
    restTime: 10,
  }));

  // Build sections
  const sections: WorkoutSection[] = [
    {
      title: 'Warm-up',
      exercises: warmUpExercises.length > 0 ? warmUpExercises : [{
        id: 0,
        name: 'Light Movement',
        description: 'Do some light movement to get your blood flowing.',
        image_url: null,
        muscle_group: 'Full Body',
        difficulty: 'beginner',
        equipment: 'none',
        is_high_load: false,
        sets: 1,
        duration: 60,
        restTime: 0,
      }],
    },
    {
      title: 'Main Workout',
      exercises: mainExercises.length > 0 ? mainExercises : [{
        id: 0,
        name: 'Bodyweight Circuit',
        description: 'Perform a circuit of bodyweight exercises.',
        image_url: null,
        muscle_group: 'Full Body',
        difficulty: level,
        equipment: 'none',
        is_high_load: false,
        sets,
        reps: goal !== 'weight_loss' ? reps : undefined,
        duration: goal === 'weight_loss' ? duration : undefined,
        restTime,
      }],
    },
    {
      title: 'Cool-down',
      exercises: coolDownExercises.length > 0 ? coolDownExercises : [{
        id: 0,
        name: 'Deep Breathing',
        description: 'Take deep breaths and relax your muscles.',
        image_url: null,
        muscle_group: 'Full Body',
        difficulty: 'beginner',
        equipment: 'none',
        is_high_load: false,
        sets: 1,
        duration: 60,
        restTime: 0,
      }],
    },
  ];

  // Generate unique ID
  const workoutId = `workout-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  return {
    id: workoutId,
    createdAt: new Date().toISOString(),
    goal,
    level,
    time,
    equipment,
    state,
    sections,
  };
}

/**
 * Get exercises from history within the last N days
 */
export function getRecentExercises(
  history: Array<{ completedAt: string; sections: WorkoutSection[] }>,
  days: number = 3
): Exercise[] {
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  const recentExercises: Exercise[] = [];

  history.forEach(workout => {
    const workoutDate = new Date(workout.completedAt);
    if (workoutDate >= cutoffDate) {
      workout.sections.forEach(section => {
        section.exercises.forEach(ex => {
          recentExercises.push({
            id: ex.id,
            name: ex.name,
            description: ex.description,
            image_url: ex.image_url,
            muscle_group: ex.muscle_group,
            difficulty: ex.difficulty,
            equipment: ex.equipment,
            is_high_load: ex.is_high_load,
          });
        });
      });
    }
  });

  return recentExercises;
}
