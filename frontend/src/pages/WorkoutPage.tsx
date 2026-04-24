import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { Timer } from '../components/Timer';
import { ExerciseCard } from '../components/ExerciseCard';

export const WorkoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentWorkout, addWorkoutToHistory } = useAppStore();

  if (!currentWorkout) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">No Active Workout</h2>
          <p className="text-gray-600 mb-4">Generate a workout to get started.</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary max-w-xs"
          >
            Generate Workout
          </button>
        </div>
      </div>
    );
  }

  const handleFinish = () => {
    if (confirm('Are you sure you want to finish this workout?')) {
      addWorkoutToHistory(currentWorkout);
      navigate('/history');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-4 px-4 pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
          <h1 className="text-lg font-bold text-gray-900">Your Workout</h1>
          <div className="w-10"></div>
        </div>

        {/* Timer - Crucial Feature */}
        <Timer />

        {/* Workout Info */}
        <div className="card mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-gray-900 capitalize">
                {currentWorkout.goal.replace('_', ' ')} Focus
              </h2>
              <p className="text-sm text-gray-500">
                {currentWorkout.time} min • {currentWorkout.equipment} • {currentWorkout.state}
              </p>
            </div>
            <span className="text-2xl">
              {currentWorkout.goal === 'weight_loss' ? '🔥' : 
               currentWorkout.goal === 'muscle' ? '💪' : '✨'}
            </span>
          </div>
        </div>

        {/* Workout Sections */}
        {currentWorkout.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">
                {sectionIndex + 1}
              </span>
              {section.title}
            </h3>
            
            <div className="space-y-3">
              {section.exercises.map((exercise, exerciseIndex) => (
                <ExerciseCard
                  key={`${sectionIndex}-${exerciseIndex}`}
                  exercise={exercise}
                  index={exerciseIndex}
                />
              ))}
            </div>
          </div>
        ))}

        {/* Finish Button */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
          <div className="max-w-md mx-auto">
            <button
              onClick={handleFinish}
              className="btn-primary bg-green-600 hover:bg-green-700"
            >
              ✓ Finish Workout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
