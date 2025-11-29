import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Brand, GeneratedImage, Generation, AspectRatio, GenerationMode, GenerationProgressState } from './types';
import { INITIAL_BRANDS } from './constants';
import MainHeader from './components/MainHeader';
import BrandTabs from './components/BrandTabs';
import NewGeneration from './components/NewGeneration';
import GenerationProgress from './components/GenerationProgress';
import ImageGallery from './components/ImageGallery';
import Lightbox from './components/Lightbox';
import GenerationGroup from './components/GenerationGroup';
import { startGeneration } from './services/generationService';

const App: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>(INITIAL_BRANDS);
  const [selectedBrandId, setSelectedBrandId] = useState<number>(1);

  const [referenceImages, setReferenceImages] = useState<File[]>([]);
  const [prompt, setPrompt] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('4:5');
  const [mode, setMode] = useState<GenerationMode>('test');
  
  const [selectedImages, setSelectedImages] = useState<Set<string>>(new Set());
  const [viewingImageId, setViewingImageId] = useState<string | null>(null);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationProgress, setGenerationProgress] = useState<GenerationProgressState | null>(null);
  
  const selectedBrand = useMemo(() => brands.find(b => b.id === selectedBrandId)!, [brands, selectedBrandId]);
  
  useEffect(() => {
    setSelectedImages(new Set());
  }, [selectedBrandId]);

  const handleImageSelection = (id: string) => {
    setSelectedImages(prev => {
        const newSelection = new Set(prev);
        if (newSelection.has(id)) {
            newSelection.delete(id);
        } else {
            newSelection.add(id);
        }
        return newSelection;
    });
  };

  const totalImageCount = useMemo(() => 
    selectedBrand.generations.reduce((acc, gen) => acc + gen.images.length, 0)
  , [selectedBrand]);

  const sortedGenerations = useMemo(() => {
    if (!selectedBrand) return [];
    return [...selectedBrand.generations].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [selectedBrand]);

  const flatGalleryImages = useMemo(() => {
    if (!selectedBrand) return [];
    return sortedGenerations
      .flatMap(g => g.images.map(img => ({ ...img, createdAt: g.createdAt })));
  }, [sortedGenerations]);

  const viewingImageIndex = useMemo(() => {
    if (!viewingImageId) return -1;
    return flatGalleryImages.findIndex(img => img.id === viewingImageId);
  }, [viewingImageId, flatGalleryImages]);

  const viewingImage = viewingImageIndex !== -1 ? flatGalleryImages[viewingImageIndex] : null;

  const handleViewImage = useCallback((id: string) => {
    setViewingImageId(id);
  }, []);
  
  const handleCloseLightbox = useCallback(() => {
    setViewingImageId(null);
  }, []);

  const handleNextImage = useCallback(() => {
    if (viewingImageIndex !== -1 && viewingImageIndex < flatGalleryImages.length - 1) {
        setViewingImageId(flatGalleryImages[viewingImageIndex + 1].id);
    }
  }, [viewingImageIndex, flatGalleryImages]);

  const handlePrevImage = useCallback(() => {
    if (viewingImageIndex !== -1 && viewingImageIndex > 0) {
        setViewingImageId(flatGalleryImages[viewingImageIndex - 1].id);
    }
  }, [viewingImageIndex, flatGalleryImages]);


  const handleAddReferenceImages = (files: File[]) => {
    setReferenceImages(prev => {
        const combined = [...prev, ...files];
        // Enforce a limit of 10 images
        if (combined.length > 10) {
            alert('You can select a maximum of 10 reference images.');
            return combined.slice(0, 10);
        }
        return combined;
    });
  };

  const handleRemoveReferenceImage = (index: number) => {
      setReferenceImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleClearReferenceImages = () => {
      setReferenceImages([]);
  };

  const handleGenerate = async () => {
    if (referenceImages.length === 0 || !prompt.trim()) {
      return;
    }

    setIsGenerating(true);
    const startTime = Date.now();
    const newGenerationId = `gen-${startTime}`;

    const newGeneration: Generation = {
      id: newGenerationId,
      brandId: selectedBrandId,
      prompt,
      mode,
      aspectRatio,
      images: [],
      createdAt: new Date().toISOString(),
      isArchived: false,
    };

    // Add pending generation to state immediately
    setBrands(prev => prev.map(b =>
      b.id === selectedBrandId ? { ...b, generations: [newGeneration, ...b.generations] } : b
    ));

    const onProgressUpdate = (status: GenerationProgressState) => {
      setGenerationProgress(status);
    };

    const onImageGenerated = (image: GeneratedImage) => {
      setBrands(prev => prev.map(b => b.id === selectedBrandId ? {
        ...b,
        generations: b.generations.map(g => g.id === newGenerationId ? {
          ...g, images: [...g.images, image].sort((a, b) => a.id.localeCompare(b.id))
        } : g)
      } : b));
    };

    const onComplete = (totalTime: number) => {
      const mockZipUrl = `/downloads/generation-${newGenerationId}.zip`;
      setBrands(prev => prev.map(b => b.id === selectedBrandId ? {
        ...b,
        generations: b.generations.map(g => g.id === newGenerationId ? { ...g, totalTime, zipUrl: mockZipUrl } : g)
      } : b));

      setGenerationProgress(prev => prev ? { ...prev, progress: 100, message: "Generation complete!" } : null);

      setTimeout(() => {
        setGenerationProgress(null);
        setIsGenerating(false);
      }, 1500);
    };

    const onError = (error: Error) => {
      console.error("Simulated generation failed:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during generation.";

      setGenerationProgress(prev => prev ? { ...prev, message: `Error: ${errorMessage}` } : null);

      // Remove the failed generation from the UI
      setBrands(prev => prev.map(b => b.id === selectedBrandId ? {
        ...b, generations: b.generations.filter(g => g.id !== newGenerationId)
      } : b));

      setTimeout(() => {
        setGenerationProgress(null);
        setIsGenerating(false);
      }, 5000);
    };
    
    startGeneration(
      { prompt, mode, aspectRatio, referenceImages },
      { onProgressUpdate, onImageGenerated, onComplete, onError },
      newGenerationId
    );
  };


  const isReadyToGenerate = referenceImages.length > 0 && prompt.trim().length > 0;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0F1419] to-[#1E293B] text-white selection:bg-blue-500/30">
      {isGenerating && generationProgress && <GenerationProgress status={generationProgress} />}
      {viewingImage && (
        <Lightbox 
            image={viewingImage}
            onClose={handleCloseLightbox}
            onNext={handleNextImage}
            onPrev={handlePrevImage}
            hasNext={viewingImageIndex < flatGalleryImages.length - 1}
            hasPrev={viewingImageIndex > 0}
        />
      )}
      <MainHeader />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <BrandTabs
          brands={brands}
          selectedBrandId={selectedBrandId}
          onBrandChange={setSelectedBrandId}
        />
        <NewGeneration
          images={referenceImages}
          onAddFiles={handleAddReferenceImages}
          onRemoveFile={handleRemoveReferenceImage}
          onClearFiles={handleClearReferenceImages}
          prompt={prompt}
          onPromptChange={setPrompt}
          aspectRatio={aspectRatio}
          onAspectRatioChange={setAspectRatio}
          mode={mode}
          onModeChange={setMode}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          isReady={isReadyToGenerate}
        />
        
        <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: selectedBrand.color }}></span>
                    <h2 className="text-2xl font-semibold text-white">
                        {selectedBrand.name} Gallery
                    </h2>
                    <span className="text-slate-400 font-mono text-sm">({totalImageCount} images)</span>
                </div>
            </div>

          {sortedGenerations.length > 0 ? (
            <div className="space-y-8">
                {sortedGenerations.map((generation, index) => (
                    <GenerationGroup
                        key={generation.id}
                        generation={generation}
                        brandColor={selectedBrand.color}
                        isInitiallyExpanded={index === 0}
                        selectedImages={selectedImages}
                        onSelectImage={handleImageSelection}
                        onViewImage={handleViewImage}
                    />
                ))}
            </div>
          ) : (
            <div className="text-center py-24 border-2 border-dashed border-slate-700 rounded-2xl">
              <p className="text-slate-400 text-xl">No generations for {selectedBrand.name} yet.</p>
              <p className="text-slate-500 mt-2">Create a new generation above to get started!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;