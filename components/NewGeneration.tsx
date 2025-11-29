import React, { useState } from 'react';
import GlassCard from './ui/GlassCard';
import PlusIcon from './icons/PlusIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import ImageUploader from './ImageUploader';
import Controls from './Controls';
import type { AspectRatio, GenerationMode } from '../types';

interface NewGenerationProps {
    images: File[];
    onAddFiles: (files: File[]) => void;
    onRemoveFile: (index: number) => void;
    onClearFiles: () => void;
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

const NewGeneration: React.FC<NewGenerationProps> = (props) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="my-8">
      <GlassCard className={`transition-all duration-500 ease-in-out ${isExpanded ? 'p-6' : 'p-0'}`}>
        {!isExpanded && (
          <button 
            onClick={() => setIsExpanded(true)}
            className="w-full flex items-center justify-center space-x-2 p-6 text-slate-300 hover:text-white transition-colors"
          >
            <PlusIcon className="w-6 h-6"/>
            <span className="text-xl font-semibold">New Generation</span>
          </button>
        )}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
             <div className="h-[60vh] lg:h-auto">
                <ImageUploader
                    images={props.images}
                    onAddFiles={props.onAddFiles}
                    onRemoveFile={props.onRemoveFile}
                    onClearFiles={props.onClearFiles}
                />
            </div>
            <div className="h-auto">
                <Controls
                    prompt={props.prompt}
                    onPromptChange={props.onPromptChange}
                    aspectRatio={props.aspectRatio}
                    onAspectRatioChange={props.onAspectRatioChange}
                    mode={props.mode}
                    onModeChange={props.onModeChange}
                    onGenerate={props.onGenerate}
                    isGenerating={props.isGenerating}
                    isReady={props.isReady}
                />
            </div>
            <button 
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
                <ChevronDownIcon className="w-6 h-6 transform rotate-180" />
            </button>
        </div>
      </GlassCard>
    </div>
  );
};

export default NewGeneration;