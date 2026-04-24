import React from 'react';
import { GeneratedExercise } from '../types';

interface ExerciseCardProps {
  exercise: GeneratedExercise;
  index?: number;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, index }) => {
  return (
    <div className="card mb-3">
      <div className="flex gap-4">
        <div className="w-20 h-20 flex-shrink-0 bg-gray-200 rounded-lg overflow-hidden">
          {exercise.image_url ? (
            <img
              src={exercise.image_url}
              alt={exercise.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '';
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          {index !== undefined && (
            <span className="text-xs font-semibold text-primary-600">
              Exercise {index + 1}
            </span>
          )}
          <h3 className="font-bold text-gray-900 truncate">{exercise.name}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {exercise.description || 'No description available'}
          </p>
          
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {exercise.muscle_group}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 capitalize">
              {exercise.difficulty}
            </span>
          </div>
          
          <div className="mt-2 pt-2 border-t border-gray-100">
            {exercise.duration !== undefined ? (
              <p className="text-sm font-semibold text-gray-700">
                {exercise.sets} sets × {exercise.duration}s work / {exercise.restTime}s rest
              </p>
            ) : (
              <p className="text-sm font-semibold text-gray-700">
                {exercise.sets} sets × {exercise.reps} reps
                {exercise.restTime ? ` (${exercise.restTime}s rest)` : ''}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
