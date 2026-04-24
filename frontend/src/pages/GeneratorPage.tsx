import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { generateWorkout, getRecentExercises } from '../utils/generator';

export const GeneratorPage: React.FC = () => {
  const navigate = useNavigate();
  const { settings, updateSettings, exercises, workoutHistory, setCurrentWorkout } = useAppStore();

  const handleGenerate = () => {
    if (exercises.length === 0) {
      alert('No exercises available. Please ensure the backend is running or refresh the page.');
      return;
    }

    // Get recent exercises to avoid repetition
    const recentExercises = getRecentExercises(workoutHistory, 3);

    // Generate workout using the core algorithm
    const workout = generateWorkout(
      exercises,
      settings.goal,
      settings.level,
      settings.time,
      settings.equipment,
      settings.state,
      recentExercises
    );

    setCurrentWorkout(workout);
    navigate('/workout');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Trainix</h1>
          <p className="text-gray-600 mt-2">Your Smart Fitness Companion</p>
        </div>

        {/* Settings Form */}
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Customize Your Workout
          </h2>

          {/* Goal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Goal
            </label>
            <select
              value={settings.goal}
              onChange={(e) =>
                updateSettings({ goal: e.target.value as any })
              }
              className="input-select"
            >
              <option value="muscle">Build Muscle</option>
              <option value="tone">Tone & Define</option>
              <option value="weight_loss">Weight Loss</option>
            </select>
          </div>

          {/* Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fitness Level
            </label>
            <select
              value={settings.level}
              onChange={(e) =>
                updateSettings({ level: e.target.value as any })
              }
              className="input-select"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="pro">Advanced</option>
            </select>
          </div>

          {/* Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration: {settings.time} minutes
            </label>
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={settings.time}
              onChange={(e) =>
                updateSettings({ time: parseInt(e.target.value) })
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>10m</span>
              <span>60m</span>
            </div>
          </div>

          {/* Equipment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Available Equipment
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['none', 'dumbbells', 'gym'] as const).map((eq) => (
                <button
                  key={eq}
                  onClick={() => updateSettings({ equipment: eq })}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    settings.equipment === eq
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {eq === 'none' ? 'None' : eq.charAt(0).toUpperCase() + eq.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How are you feeling?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'energetic', label: '⚡ Energetic', icon: '⚡' },
                { value: 'tired', label: '😴 Tired', icon: '😴' },
              ].map((state) => (
                <button
                  key={state.value}
                  onClick={() => updateSettings({ state: state.value as any })}
                  className={`py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                    settings.state === state.value
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {state.label}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            className="btn-primary mt-6 text-lg"
          >
            🎯 Generate Workout
          </button>
        </div>

        {/* Info Card */}
        <div className="mt-6 p-4 bg-blue-50 rounded-xl">
          <p className="text-sm text-blue-800">
            💡 <strong>Smart Generation:</strong> Your workout is personalized based on your goals, 
            available equipment, and energy level. Exercises from the last 3 days are automatically 
            excluded to keep things fresh!
          </p>
        </div>
      </div>
    </div>
  );
};
