import React, { useEffect, useState, useCallback } from 'react';
import type { GeneratedImage } from '../types';
import GlassCard from './ui/GlassCard';
import XIcon from './icons/XIcon';
import ArrowLeftIcon from './icons/ArrowLeftIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';
import Skeleton from './ui/Skeleton';
import { formatDistanceToNow } from '../utils';

interface LightboxProps {
  image: GeneratedImage & { createdAt: string };
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const Lightbox: React.FC<LightboxProps> = ({ image, onClose, onNext, onPrev, hasNext, hasPrev }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Reset loaded state when image changes
    setIsLoaded(false);
    setShow(false); // Start fade-in animation for new image
    const timer = setTimeout(() => setShow(true), 50); // short delay to trigger transition
    return () => clearTimeout(timer);
  }, [image.id]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowRight' && hasNext) onNext();
    if (e.key === 'ArrowLeft' && hasPrev) onPrev();
  }, [onClose, onNext, onPrev, hasNext, hasPrev]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };
  
  const NavButton: React.FC<{direction: 'prev' | 'next', disabled: boolean, onClick: () => void}> = ({ direction, disabled, onClick }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed z-20"
        style={direction === 'prev' ? { left: '1rem' } : { right: '1rem' }}
        aria-label={direction === 'prev' ? 'Previous image' : 'Next image'}
    >
        {direction === 'prev' ? <ArrowLeftIcon /> : <ArrowRightIcon />}
    </button>
  );

  return (
    <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[100] p-4 animate-fade-in"
        onClick={onClose}
    >
      <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
        
        {hasPrev && <NavButton direction="prev" disabled={!hasPrev} onClick={onPrev} />}
        
        <div className={`relative max-w-[90vw] max-h-[90vh] flex items-center justify-center transition-all duration-300 ease-in-out ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              {!isLoaded && <Skeleton className="w-full h-full" style={{aspectRatio: `${image.width}/${image.height}`}} />}
            </div>
            <img
                src={image.url}
                alt={image.prompt}
                className={`block max-w-full max-h-full object-contain rounded-lg shadow-2xl transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={handleImageLoad}
                style={{
                  maxHeight: 'calc(100vh - 8rem)',
                  maxWidth: 'calc(100vw - 8rem - 250px)', // Adjust for info panel
                }}
            />
        </div>

        {hasNext && <NavButton direction="next" disabled={!hasNext} onClick={onNext} />}

        <GlassCard className={`absolute right-4 top-1/2 -translate-y-1/2 w-64 p-4 space-y-3 transition-all duration-300 ease-in-out ${show ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
            <h3 className="text-lg font-semibold text-white border-b border-white/10 pb-2">Details</h3>
            <div>
              <label className="text-xs font-semibold text-slate-400">PROMPT</label>
              <p className="text-sm text-slate-200 mt-1 max-h-48 overflow-y-auto">{image.prompt}</p>
            </div>
             <div>
              <label className="text-xs font-semibold text-slate-400">DIMENSIONS</label>
              <p className="text-sm font-mono text-slate-200 mt-1">{image.width} x {image.height}</p>
            </div>
             <div>
              <label className="text-xs font-semibold text-slate-400">GENERATED</label>
              <p className="text-sm font-mono text-slate-200 mt-1">{formatDistanceToNow(image.createdAt)}</p>
            </div>
        </GlassCard>

        <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors z-20"
            aria-label="Close lightbox"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in {
            animation: fade-in 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Lightbox;
