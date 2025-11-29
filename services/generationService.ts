import type { GeneratedImage, GenerationProgressState, AspectRatio, GenerationMode } from '../types';
import { GENERATION_CONFIG, ASPECT_RATIOS } from '../constants';
import { fileToBase64 } from '../utils';

const N8N_WEBHOOK_URL = 'https://auroravision.app.n8n.cloud/webhook/wavespeed-edit';

const getMockImageUrl = (seed: string, width: number, height: number): string => {
    return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

interface GenerationParams {
    prompt: string;
    mode: GenerationMode;
    aspectRatio: AspectRatio;
    referenceImages: File[];
}

interface GenerationCallbacks {
    onProgressUpdate: (status: GenerationProgressState) => void;
    onImageGenerated: (image: GeneratedImage) => void;
    onComplete: (totalTime: number) => void;
    onError: (error: Error) => void;
}

/**
 * Integrates with a real n8n webhook to trigger the generation process.
 * The progress and image results are still SIMULATED for now.
 * The next step would be to replace the simulation with a polling mechanism
 * to fetch real results from a backend service.
 */
export const startGeneration = async (
    { prompt, mode, aspectRatio, referenceImages }: GenerationParams,
    callbacks: GenerationCallbacks,
    newGenerationId: string
): Promise<void> => {
    console.log(`Triggering n8n webhook for generation ID:`, newGenerationId);
    
    const { onProgressUpdate, onImageGenerated, onComplete, onError } = callbacks;
    const config = GENERATION_CONFIG[mode];
    const startTime = Date.now();

    try {
        // --- REAL INTEGRATION ---
        onProgressUpdate({
            progress: 1,
            elapsedTime: 0,
            estimatedTime: config.time,
            imagesGenerated: 0,
            totalImages: config.count,
            message: "Preparing reference images..."
        });

        const reference_images = await Promise.all(
            referenceImages.map(file => fileToBase64(file))
        );

        const payload = {
            prompt,
            mode,
            aspectRatio,
            reference_images,
            generationId: newGenerationId,
        };
        
        onProgressUpdate({
            progress: 5,
            elapsedTime: (Date.now() - startTime) / 1000,
            estimatedTime: config.time - 5,
            imagesGenerated: 0,
            totalImages: config.count,
            message: "Triggering generation workflow..."
        });

        const response = await fetch(N8N_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`n8n webhook failed: ${response.status} ${errorText}`);
        }

        console.log('n8n workflow triggered successfully. Now starting frontend simulation of progress.');
        // --- END OF REAL INTEGRATION ---


        // --- SIMULATION OF PROGRESS AND RESULTS (to be replaced with polling) ---
        let imagesGenerated = 0;

        const generateNextImage = () => {
            if (imagesGenerated >= config.count) {
                const totalTime = (Date.now() - startTime) / 1000;
                onComplete(totalTime);
                return;
            }

            // Simulate the time it takes for each image after the initial trigger
            const delay = (config.time / config.count) * 1000 * (0.8 + Math.random() * 0.4);

            setTimeout(() => {
                imagesGenerated++;
                const arConfig = ASPECT_RATIOS.find(ar => ar.id === aspectRatio) || ASPECT_RATIOS[0];
                const newImage: GeneratedImage = {
                    id: `${newGenerationId}-img-${imagesGenerated - 1}`,
                    generationId: newGenerationId,
                    url: getMockImageUrl(`${newGenerationId}-${imagesGenerated}`, arConfig.dims.w, arConfig.dims.h),
                    width: arConfig.dims.w,
                    height: arConfig.dims.h,
                    prompt: `Simulated: ${prompt}`,
                    generationTime: delay / 1000,
                };
                onImageGenerated(newImage);

                const progress = 5 + ((imagesGenerated / config.count) * 95); // Start progress from 5% after trigger
                const elapsedTime = (Date.now() - startTime) / 1000;
                const estimatedTotalTime = config.time;
                const estimatedTime = Math.max(0, estimatedTotalTime - elapsedTime);

                onProgressUpdate({
                    progress,
                    elapsedTime,
                    estimatedTime,
                    imagesGenerated,
                    totalImages: config.count,
                    message: `Workflow running... Image ${imagesGenerated} of ${config.count}`
                });

                generateNextImage();
            }, delay);
        };

        // Start the recursive generation simulation
        generateNextImage();

    } catch (error) {
        onError(error instanceof Error ? error : new Error('An unknown error occurred'));
    }
};
