import React, { useState, useEffect } from 'react';

interface TimerProps {
  initialSeconds?: number;
  onFinish?: () => void;
}

export const Timer: React.FC<TimerProps> = ({ initialSeconds = 0, onFinish }) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('stopwatch');

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        if (mode === 'stopwatch') {
          setSeconds(s => s + 1);
        } else {
          setSeconds(s => {
            if (s <= 1) {
              setIsRunning(false);
              onFinish?.();
              return 0;
            }
            return s - 1;
          });
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, mode, onFinish]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(mode === 'stopwatch' ? 0 : initialSeconds);
  };

  const toggleMode = () => {
    setIsRunning(false);
    setMode(mode === 'stopwatch' ? 'timer' : 'stopwatch');
    setSeconds(mode === 'stopwatch' ? 300 : 0); // Default 5 min timer or 0 for stopwatch
  };

  return (
    <div className="bg-gray-900 text-white rounded-xl p-4 mb-4">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-gray-400">
          {mode === 'stopwatch' ? 'Stopwatch' : 'Timer'}
        </span>
        <button
          onClick={toggleMode}
          className="text-xs bg-gray-700 hover:bg-gray-600 px-2 py-1 rounded transition-colors"
        >
          Switch to {mode === 'stopwatch' ? 'Timer' : 'Stopwatch'}
        </button>
      </div>
      
      <div className="text-center">
        <div className="text-5xl font-mono font-bold mb-4">
          {formatTime(seconds)}
        </div>
        
        <div className="flex gap-2 justify-center">
          <button
            onClick={handleStartPause}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              isRunning
                ? 'bg-yellow-500 hover:bg-yellow-600'
                : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};
