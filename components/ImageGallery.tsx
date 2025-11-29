import React from 'react';
import type { GeneratedImage } from '../types';
import ImageCard from './ImageCard';
import { formatDateForGallery } from '../utils';

export type GalleryItem = GeneratedImage & { createdAt: string } | { type: 'date-separator'; date: string };

interface ImageGalleryProps {
  items: GalleryItem[];
  selectedImages: Set<string>;
  onSelectImage: (id: string) => void;
  onViewImage: (id: string) => void;
}

const DateSeparator: React.FC<{ date: string }> = ({ date }) => (
  <div className="mb-4 pt-4 break-after-column" style={{ columnSpan: 'all' }}>
    <h3 className="text-lg font-semibold text-slate-300 border-b border-white/10 pb-2">{formatDateForGallery(date)}</h3>
  </div>
);


const ImageGallery: React.FC<ImageGalleryProps> = ({ items, selectedImages, onSelectImage, onViewImage }) => {
  if (!items || items.length === 0) {
    return null;
  }
  
  let imageIndex = 0;

  return (
    <section className="w-full">
      <div className="[column-count:2] sm:[column-count:3] md:[column-count:4] lg:[column-count:5] xl:[column-count:6] 2xl:[column-count:7] gap-4">
        {items.map((item) => {
          if ('type' in item && item.type === 'date-separator') {
            imageIndex = 0; // Reset index for new date group
            return <DateSeparator key={item.date} date={item.date} />;
          }
          
          const image = item as GeneratedImage & { createdAt: string };
          const currentIndex = imageIndex++;
          return (
            <ImageCard 
              key={image.id} 
              image={image} 
              createdAt={image.createdAt}
              index={currentIndex}
              isSelected={selectedImages.has(image.id)}
              onSelect={onSelectImage}
              onView={onViewImage}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ImageGallery;
