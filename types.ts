export type AspectRatio = '4:5' | '9:16' | '16:9' | '1:1';

export type GenerationMode = 'test' | 'production';

export interface GeneratedImage {
  id: string;
  generationId: string;
  url: string;
  width: number;
  height: number;
  prompt: string;
  generationTime: number; // in seconds
}

export interface Generation {
  id:string;
  brandId: number;
  prompt: string;
  mode: GenerationMode;
  aspectRatio: AspectRatio;
  images: GeneratedImage[];
  createdAt: string; // ISO string for date
  isArchived: boolean;
  totalTime?: number; // Total time for the whole batch
  zipUrl?: string; // Optional URL for downloading all images as a zip
}

export interface Brand {
  id: number;
  name: string;
  color: string; // hex code
  generations: Generation[];
}

export interface GenerationProgressState {
  progress: number;
  elapsedTime: number;
  estimatedTime: number;
  imagesGenerated: number;
  totalImages: number;
  message: string;
}