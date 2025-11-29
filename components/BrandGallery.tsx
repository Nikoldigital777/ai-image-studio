import React from 'react';
import type { Brand } from '../types';
import ImageGallery from './ImageGallery';
import RefreshIcon from './icons/RefreshIcon';

interface BrandGalleryProps {
  brand: Brand;
  onArchive: (brandId: number) => void;
  onSync: (brandId: number) => void;
  isSyncing: boolean;
}

const BrandGallery: React.FC<BrandGalleryProps> = ({ brand, onArchive, onSync, isSyncing }) => {

  const handleArchive = () => {
    if (window.confirm(`Are you sure you want to archive all images for ${brand.name}? This cannot be undone.`)) {
        onArchive(brand.id);
    }
  }

  // Fix: Calculate all images and count from generations, as `brand.images` does not exist.
  // FIX: Mapped images to include `createdAt` from the parent generation to satisfy the `GalleryItem` type.
  const allImages = brand.generations.flatMap(gen => gen.images.map(img => ({ ...img, createdAt: gen.createdAt })));
  const imageCount = allImages.length;


  return (
    <div className="w-full mt-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <span className={`w-3 h-3 rounded-full ${brand.color}`}></span>
          <h2 className="text-3xl font-bold text-white">
            {brand.name} Gallery
          </h2>
          <span className="text-slate-400 font-mono">({imageCount} images)</span>
        </div>
        <div className="flex items-center space-x-2">
           <button 
              onClick={() => onSync(brand.id)}
              disabled={isSyncing}
              className="px-4 py-2 flex items-center space-x-2 bg-blue-600/20 border border-blue-500/50 text-blue-300 rounded-lg font-semibold hover:bg-blue-600/40 hover:text-blue-200 transition-colors disabled:opacity-50 disabled:cursor-wait"
            >
              <RefreshIcon className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync Images'}</span>
            </button>
          {imageCount > 0 && (
              <button 
                onClick={handleArchive}
                className="px-4 py-2 bg-red-600/20 border border-red-500/50 text-red-300 rounded-lg font-semibold hover:bg-red-600/40 hover:text-red-200 transition-colors"
              >
                  Archive All Images
              </button>
          )}
        </div>
      </div>
      {imageCount > 0 ? (
        // Fix: Pass required props to ImageGallery. `selectedImages` and `onSelectImage` are stubbed as they are not available in BrandGalleryProps.
        <ImageGallery
          // FIX: The ImageGallery component expects an `items` prop, not `images`.
          items={allImages}
          // Fix: Removed unsupported 'aspectRatio' prop and added missing 'viewMode' prop.
          // FIX: Removed `viewMode` prop as it's not defined on `ImageGallery` and `brand.galleryView` does not exist on `Brand` type.
          selectedImages={new Set()}
          onSelectImage={() => {}}
          // FIX: Add missing 'onViewImage' prop.
          onViewImage={() => {}}
        />
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-slate-700 rounded-lg">
            <p className="text-slate-400 text-lg">No images yet for this brand.</p>
            <p className="text-slate-500">Generate or sync some to get started!</p>
        </div>
      )}
    </div>
  );
};

export default BrandGallery;