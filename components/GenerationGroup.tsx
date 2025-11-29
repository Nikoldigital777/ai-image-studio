import React from 'react';
import type { Generation } from '../types';
import GlassCard from './ui/GlassCard';
import ImageGallery from './ImageGallery';
import DownloadIcon from './icons/DownloadIcon';
import ArchiveIcon from './icons/ArchiveIcon';
import { formatDistanceToNow, formatSeconds } from '../utils';


interface GenerationGroupProps {
  generation: Generation;
  brandColor: string;
  isInitiallyExpanded: boolean;
  selectedImages: Set<string>;
  onSelectImage: (id: string) => void;
  // FIX: Added onViewImage prop to be passed to ImageGallery
  onViewImage: (id: string) => void;
}

const GenerationGroup: React.FC<GenerationGroupProps> = ({ generation, brandColor, isInitiallyExpanded, selectedImages, onSelectImage, onViewImage }) => {

  return (
    <GlassCard as="section" className="overflow-hidden transition-all duration-500 ease-in-out border-l-4" style={{borderColor: brandColor}}>
      <header className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            <h3 className="text-lg font-bold text-white">
              {isInitiallyExpanded ? 'Latest Generation' : `Generation from ${formatDistanceToNow(generation.createdAt)}`}
            </h3>
            <div className="flex items-center space-x-3 text-sm text-slate-400 font-mono mt-1 md:mt-0">
              <span>{generation.images.length} images</span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline">{formatDistanceToNow(generation.createdAt)}</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
              <button 
                onClick={(e) => { e.stopPropagation(); /* TODO: Implement Download */}}
                className="hidden md:flex items-center space-x-2 text-slate-300 hover:text-white transition-colors text-sm"
                aria-label="Download all images in this generation as a ZIP file"
              >
                <DownloadIcon className="w-4 h-4" /> <span>Download ZIP</span>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); /* TODO: Implement Archive */}}
                className="hidden md:flex items-center space-x-2 text-slate-300 hover:text-white transition-colors text-sm"
                aria-label="Archive this generation"
              >
                <ArchiveIcon className="w-4 h-4" /> <span>Archive</span>
              </button>
          </div>
        </div>
        <p className="text-sm text-slate-400 mt-2 pr-10">{generation.prompt}</p>
        <p className="text-xs text-slate-500 font-mono mt-1">
          {generation.mode} mode • {generation.totalTime ? `${formatSeconds(generation.totalTime)} total` : ''}
        </p>
      </header>
      <div className="p-4 pt-0">
          <ImageGallery 
            // FIX: The ImageGallery component expects an `items` prop, not `images`.
            // FIX: Mapped images to include `createdAt` from the parent generation to satisfy the `GalleryItem` type.
            items={generation.images.map(img => ({...img, createdAt: generation.createdAt}))}
            // FIX: Removed `viewMode` prop as it is not defined on `ImageGallery`.
            selectedImages={selectedImages} 
            onSelectImage={onSelectImage} 
            // FIX: Pass down onViewImage prop to ImageGallery
            onViewImage={onViewImage}
          />
      </div>
    </GlassCard>
  );
};

export default GenerationGroup;