import React, { useState, useEffect } from 'react';
import type { GeneratedImage } from '../types';
import DownloadIcon from './icons/DownloadIcon';
import CameraIcon from './icons/CameraIcon';
import Skeleton from './ui/Skeleton';
import CheckIcon from './icons/CheckIcon';
import { formatDistanceToNow } from '../utils';

interface ImageCardProps {
  image: GeneratedImage;
  index: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onView: (id: string) => void;
  createdAt: string;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, index, isSelected, onSelect, onView, createdAt }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, index * 50); // Stagger delay
    return () => clearTimeout(timer);
  }, [index]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div
      className={`relative group transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] mb-4 break-inside-avoid ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div
        className={`w-full overflow-hidden rounded-2xl bg-slate-900/60 border border-white/10 shadow-lg transition-shadow cursor-pointer ${
          isSelected ? 'ring-2 ring-blue-500 shadow-blue-500/20' : ''
        }`}
        onClick={() => onView(image.id)}
      >
        <div className="relative">
          {!isLoaded && <Skeleton className="absolute inset-0" style={{ aspectRatio: `${image.width || 1}/${image.height || 1}` }}/>}
          <img
            src={image.url}
            alt={image.prompt}
            className={`w-full h-auto object-cover transition-all duration-700 ease-in-out ${
              isLoaded ? 'blur-0 scale-100' : 'blur-md scale-110'
            }`}
            onLoad={handleImageLoad}
            loading="lazy"
          />
          
          <div className={`absolute inset-0 transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute top-0 left-0 right-0 p-3 flex justify-end items-center bg-gradient-to-b from-black/40 to-transparent">
              <button 
                onClick={(e) => { e.stopPropagation(); onSelect(image.id); }}
                className={`w-6 h-6 rounded-md flex items-center justify-center transition-all duration-200 border-2 ${isSelected ? 'bg-blue-500 border-blue-400' : 'bg-black/40 backdrop-blur-sm border-white/30 group-hover:border-white/70'}`}
                aria-label="Select image"
              >
                {isSelected && <CheckIcon className="w-4 h-4 text-white" />}
              </button>
            </div>
            
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 text-center">
                <div className="space-y-3">
                    <button 
                        onClick={(e) => { e.stopPropagation(); onView(image.id); }}
                        className="flex items-center space-x-2 text-white font-semibold hover:text-blue-400 transition-colors">
                        <CameraIcon className="w-5 h-5"/>
                        <span>View Full Size</span>
                    </button>
                    <button 
                        onClick={(e) => { e.stopPropagation(); /* TODO: Implement Download */ }}
                        className="flex items-center space-x-2 text-white font-semibold hover:text-blue-400 transition-colors">
                        <DownloadIcon className="w-5 h-5"/>
                        <span>Download</span>
                    </button>
                </div>
            </div>
          </div>
        </div>
        <div className="p-3">
          <p className="font-mono text-xs text-slate-300 line-clamp-3 break-words">{`{"scene": "${image.prompt.replace(/"/g, '\\"')}"}`}</p>
          <div className="flex justify-between items-center text-xs text-slate-400 font-mono mt-2 pt-2 border-t border-white/10">
            <span>Nano Banana</span>
            <span>{formatDistanceToNow(createdAt).toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
