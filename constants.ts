import { Brand, AspectRatio, GeneratedImage, Generation } from './types';

export const PROMPT_LIMITS = {
  warn: 18000,
  max: 20000,
};

export const GENERATION_CONFIG = {
  test: {
    count: 2,
    time: 150, // 2.5 minutes in seconds
  },
  production: {
    count: 10,
    time: 780, // 13 minutes in seconds
  },
};

export const ASPECT_RATIOS: { id: AspectRatio; label: string; emoji: string, dims: { w: number, h: number } }[] = [
  { id: '4:5', label: 'Portrait', emoji: '📱', dims: { w: 1024, h: 1280 } },
  { id: '9:16', label: 'Stories', emoji: '📲', dims: { w: 1080, h: 1920 } },
  { id: '16:9', label: 'Wide', emoji: '🖥️', dims: { w: 1920, h: 1080 } },
  { id: '1:1', label: 'Square', emoji: '⬜', dims: { w: 1024, h: 1024 } },
];

// MOCK DATA
const MOCK_IMAGES_GEN1: GeneratedImage[] = Array.from({ length: 10 }, (_, i) => ({
  id: `g1-img-${i + 1}`,
  generationId: 'gen-1',
  url: `https://picsum.photos/seed/bogtrotter-gen1-img${i + 1}/${ASPECT_RATIOS[0].dims.w}/${ASPECT_RATIOS[0].dims.h}`,
  width: ASPECT_RATIOS[0].dims.w,
  height: ASPECT_RATIOS[0].dims.h,
  prompt: "A rugged adventurer wearing Bogtrotter gear, crossing a misty mountain pass at dawn. Cinematic, photorealistic.",
  generationTime: 2.1 + Math.random(),
}));

const MOCK_IMAGES_GEN2: GeneratedImage[] = Array.from({ length: 2 }, (_, i) => ({
  id: `g2-img-${i + 1}`,
  generationId: 'gen-2',
  url: `https://picsum.photos/seed/bogtrotter-gen2-img${i + 1}/${ASPECT_RATIOS[3].dims.w}/${ASPECT_RATIOS[3].dims.h}`,
  width: ASPECT_RATIOS[3].dims.w,
  height: ASPECT_RATIOS[3].dims.h,
  prompt: "Quick test shot of a new Bogtrotter waterproof boot splashing in a puddle, square format.",
  generationTime: 1.8 + Math.random(),
}));

const MOCK_GENERATIONS_BRAND_A: Generation[] = [
  {
    id: 'gen-1',
    brandId: 1,
    prompt: "A rugged adventurer wearing Bogtrotter gear, crossing a misty mountain pass at dawn. Cinematic, photorealistic.",
    mode: 'production',
    aspectRatio: '4:5',
    images: MOCK_IMAGES_GEN1,
    createdAt: new Date().toISOString(),
    isArchived: false,
    totalTime: 142,
  },
  {
    id: 'gen-2',
    brandId: 1,
    prompt: "Quick test shot of a new Bogtrotter waterproof boot splashing in a puddle, square format.",
    mode: 'test',
    aspectRatio: '1:1',
    images: MOCK_IMAGES_GEN2,
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    isArchived: false,
    totalTime: 25,
  }
];


export const INITIAL_BRANDS: Brand[] = [
  { id: 1, name: 'Bogtrotter', color: '#3B82F6', generations: MOCK_GENERATIONS_BRAND_A },
  { id: 2, name: 'FatPig', color: '#10B981', generations: [] },
  { id: 3, name: 'SecondKind', color: '#F59E0B', generations: [] },
  { id: 4, name: 'Omi', color: '#8B5CF6', generations: [] },
];