import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const { workoutHistory } = useAppStore();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getGoalIcon = (goal: string) => {
    switch (goal) {
      case 'weight_loss': return '🔥';
      case 'muscle': return '💪';
      case 'tone': return '✨';
      default: return '🏋️';
    }
  };

  if (workoutHistory.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-6 px-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900">History</h1>
          </div>

          {/* Empty State */}
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No Workouts Yet</h2>
            <p className="text-gray-600 mb-6">Complete your first workout to see it here!</p>
            <button
              onClick={() => navigate('/')}
              className="btn-primary max-w-xs"
            >
              Generate Workout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-gray-600 hover:text-gray-900"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">History</h1>
        </div>

        {/* Stats Summary */}
        <div className="card mb-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
          <div className="text-center">
            <p className="text-primary-100 text-sm">Total Workouts</p>
            <p className="text-4xl font-bold">{workoutHistory.length}</p>
          </div>
        </div>

        {/* History List */}
        <div className="space-y-3">
          {workoutHistory.map((workout, index) => (
            <div key={workout.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{getGoalIcon(workout.goal)}</span>
                    <h3 className="font-semibold text-gray-900 capitalize">
                      {workout.goal.replace('_', ' ')}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-500">
                    {workout.exerciseCount} exercises
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">
                    {formatDate(workout.completedAt)}
                  </p>
                  {index === 0 && (
                    <span className="inline-block mt-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      Latest
                    </span>
                  )}
                </div>
              </div>
              
              {/* Exercise Preview */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-2">Exercises:</p>
                <div className="flex flex-wrap gap-1">
                  {workout.sections.slice(0, 1).flatMap(s => s.exercises).slice(0, 3).map((ex, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {ex.name}
                    </span>
                  ))}
                  {workout.sections.flatMap(s => s.exercises).length > 3 && (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">
                      +{workout.sections.flatMap(s => s.exercises).length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
