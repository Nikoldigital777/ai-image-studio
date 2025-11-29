import React, { useState, useCallback } from 'react';
import GlassCard from './ui/GlassCard';
import CameraIcon from './icons/CameraIcon';
import XIcon from './icons/XIcon';
import PlusIcon from './icons/PlusIcon';

interface ImageUploaderProps {
  images: File[];
  onAddFiles: (files: File[]) => void;
  onRemoveFile: (index: number) => void;
  onClearFiles: () => void;
}

const MAX_FILES = 10;

const ImageUploader: React.FC<ImageUploaderProps> = ({ images, onAddFiles, onRemoveFile, onClearFiles }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileDrop = (files: FileList | null) => {
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      const total = images.length + newFiles.length;
      if (total > MAX_FILES) {
        alert(`You can only upload a maximum of ${MAX_FILES} images.`);
        const allowedNewFiles = newFiles.slice(0, MAX_FILES - images.length);
        if (allowedNewFiles.length > 0) {
            onAddFiles(allowedNewFiles);
        }
      } else {
        onAddFiles(newFiles);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileDrop(e.target.files);
    e.target.value = ''; // Reset input to allow re-uploading the same file
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileDrop(e.dataTransfer.files);
  }, [images.length]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  const canAddMore = images.length < MAX_FILES;

  return (
    <GlassCard className="p-4 h-full flex flex-col transition-all duration-300 ease-in-out">
      {images.length === 0 ? (
        <label
          htmlFor="file-upload"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          className={`w-full h-full flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition-all duration-300 ${isDragging ? 'border-blue-500 bg-blue-500/10' : 'border-slate-500 hover:border-slate-400'}`}
        >
          <div className="text-center text-slate-400">
            <CameraIcon className="mx-auto h-12 w-12" />
            <p className="mt-4 text-lg">
              <span className="font-semibold text-blue-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm text-slate-500 mt-1">Up to {MAX_FILES} images (PNG, JPG, WEBP)</p>
          </div>
          <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" multiple />
        </label>
      ) : (
        <div className="flex flex-col h-full w-full">
            <div className="flex justify-between items-center mb-4 px-2">
                <h3 className="font-semibold text-slate-200">Reference Images ({images.length} / {MAX_FILES})</h3>
                <button 
                    onClick={onClearFiles} 
                    className="text-sm font-medium text-slate-400 hover:text-red-400 transition-colors"
                >
                    Clear All
                </button>
            </div>

            <div className="flex-grow overflow-y-auto pr-2 -mr-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {images.map((file, index) => (
                        <div key={`${file.name}-${index}`} className="relative group aspect-square">
                            <img 
                                src={URL.createObjectURL(file)} 
                                alt={`Reference ${index + 1}`}
                                className="w-full h-full object-cover rounded-lg"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                                <button
                                    onClick={() => onRemoveFile(index)}
                                    className="absolute top-1 right-1 w-6 h-6 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors"
                                    aria-label="Remove image"
                                >
                                    <XIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {canAddMore && (
                 <div className="mt-4 pt-4 border-t border-white/10">
                    <label htmlFor="file-upload-more" className="w-full flex items-center justify-center space-x-2 p-3 text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg cursor-pointer transition-colors">
                        <PlusIcon className="w-5 h-5"/>
                        <span className="font-semibold">Add More</span>
                    </label>
                    <input id="file-upload-more" type="file" multiple onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" className="sr-only"/>
                </div>
            )}
        </div>
      )}
    </GlassCard>
  );
};

export default ImageUploader;