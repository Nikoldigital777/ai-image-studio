import React from 'react';
import type { GenerationProgressState } from '../types';
import GlassCard from './ui/GlassCard';

interface GenerationProgressProps {
  status: GenerationProgressState;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}m ${secs}s`;
};

const GenerationProgress: React.FC<GenerationProgressProps> = ({ status }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <GlassCard className="w-full max-w-lg p-6 space-y-4 text-white">
        <h2 className="text-xl font-semibold text-center">{status.message}</h2>
        <div className="relative w-full bg-slate-700/50 rounded-full h-4 overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500 ease-linear"
            style={{ width: `${status.progress}%` }}
          >
            <div className="absolute inset-0 shimmer opacity-50"></div>
          </div>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white mix-blend-difference">
            {Math.round(status.progress)}%
          </span>
        </div>
        <div className="flex justify-between text-sm font-mono text-slate-300">
          <span>Elapsed: {formatTime(status.elapsedTime)}</span>
          <span>
            {status.imagesGenerated}/{status.totalImages} images
          </span>
          <span>Est. Remaining: {formatTime(status.estimatedTime)}</span>
        </div>
      </GlassCard>
    </div>
  );
};

export default GenerationProgress;
