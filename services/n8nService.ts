import type { GeneratedImage } from '../types';

type NewImagePayload = Omit<GeneratedImage, 'id' | 'generationId' | 'brandId'>;


/**
 * This is a MOCK service to simulate fetching images from a backend
 * that would be populated by an n8n webhook.
 *
 * In a real application, this function would make a network request to your API endpoint, for example:
 *
 * const response = await fetch('/api/get-new-images');
 * if (!response.ok) {
 *   throw new Error('Failed to fetch new images');
 * }
 * const data = await response.json();
 * return data.images;
 *
 */

// Using a simple function to generate different image seeds
const getMockImageUrl = (seed: string, width: number, height: number) => {
    return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

const MOCK_DATA_SOURCE: Omit<NewImagePayload, 'url'>[] = [
  {
    width: 1024,
    height: 1280,
    prompt: "Synced via n8n from Cloudinary (Portrait)",
    generationTime: 0.5,
  },
  {
    width: 1024,
    height: 1024,
    prompt: "Another image from the webhook (Square)",
    generationTime: 0.4,
  }
];

export const fetchNewImages = (): Promise<NewImagePayload[]> => {
  console.log('Simulating fetch for new images from n8n webhook backend...');
  
  return new Promise(resolve => {
    setTimeout(() => {
      // Create new image objects with unique URLs each time
      const newImages: NewImagePayload[] = MOCK_DATA_SOURCE.map((img, i) => ({
        ...img,
        url: getMockImageUrl(`${Date.now()}-${i}`, img.width, img.height),
      }));
      
      console.log('Received new images:', newImages);
      resolve(newImages);
    }, 1500); // Simulate network delay
  });
};
