import React from 'react';
import type { AspectRatio, GenerationMode } from '../types';
import { PROMPT_LIMITS, ASPECT_RATIOS } from '../constants';
import GlassCard from './ui/GlassCard';
import Toggle from './ui/Toggle';

interface ControlsProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  aspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
  mode: GenerationMode;
  onModeChange: (mode: GenerationMode) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  isReady: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  prompt,
  onPromptChange,
  aspectRatio,
  onAspectRatioChange,
  mode,
  onModeChange,
  onGenerate,
  isGenerating,
  isReady
}) => {
  const charCount = prompt.length;
  const charColor =
    charCount >= PROMPT_LIMITS.max
      ? 'text-red-500'
      : charCount >= PROMPT_LIMITS.warn
      ? 'text-yellow-400'
      : 'text-green-400';

  return (
    <GlassCard className="p-6 h-full flex flex-col space-y-6">
      <div className="flex-grow flex flex-col">
        <label htmlFor="prompt" className="text-slate-300 mb-2 font-medium">Creative Prompt</label>
        <div className="relative flex-grow">
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="Describe the changes you want..."
            className="w-full h-full min-h-[200px] max-h-[400px] bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-slate-200 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            maxLength={PROMPT_LIMITS.max}
          />
          <div className={`absolute bottom-3 right-3 text-sm font-mono ${charColor}`}>
            {charCount} / {PROMPT_LIMITS.max}
          </div>
        </div>
      </div>

      <div>
        <label className="text-slate-300 mb-3 block font-medium">Aspect Ratio</label>
        <div className="grid grid-cols-4 gap-3">
          {ASPECT_RATIOS.map(({ id, emoji }) => (
            <button
              key={id}
              onClick={() => onAspectRatioChange(id)}
              className={`py-2 rounded-lg transition-all duration-300 border ${
                aspectRatio === id
                  ? 'bg-blue-600 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]'
                  : 'bg-slate-700/50 border-slate-600 hover:bg-slate-700'
              }`}
            >
              <span className="text-2xl">{emoji}</span>
              <span className="block text-xs text-slate-300 font-mono mt-1">{id}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <label className="text-slate-300 font-medium">Mode</label>
        <div className="flex items-center space-x-3 text-sm">
          <span className={`transition-colors ${mode === 'test' ? 'text-white' : 'text-slate-400'}`}>Test</span>
          <Toggle enabled={mode === 'production'} onChange={(e) => onModeChange(e ? 'production' : 'test')} />
          <span className={`transition-colors ${mode === 'production' ? 'text-white' : 'text-slate-400'}`}>Production</span>
        </div>
      </div>
       <div className="text-center text-xs text-slate-400 bg-slate-800/40 p-2 rounded-md">
        {mode === 'test' ? '2 images, ~2.5 mins' : '10 images, ~13 mins'}
      </div>

      <button
        onClick={onGenerate}
        disabled={isGenerating || !isReady}
        className="w-full py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg transition-all duration-300 ease-in-out enabled:hover:scale-105 enabled:hover:shadow-[0_0_20px_rgba(59,130,246,0.7)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? '⚙️ Generating...' : 'Generate Images'}
      </button>
    </GlassCard>
  );
};

export default Controls;