'use server';

/**
 * @fileOverview Generates AI-based cyberpunk images for the hero section of the site.
 *
 * - generateHeroImage - A function that generates the image.
 * - AIImageHeroSectionInput - The input type for the generateHeroImage function.
 * - AIImageHeroSectionOutput - The return type for the generateHeroImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIImageHeroSectionInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the desired cyberpunk image.'),
});
export type AIImageHeroSectionInput = z.infer<typeof AIImageHeroSectionInputSchema>;

const AIImageHeroSectionOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type AIImageHeroSectionOutput = z.infer<typeof AIImageHeroSectionOutputSchema>;

export async function generateHeroImage(input: AIImageHeroSectionInput): Promise<AIImageHeroSectionOutput> {
  return generateHeroImageFlow(input);
}

const generateHeroImagePrompt = ai.definePrompt({
  name: 'generateHeroImagePrompt',
  input: {schema: AIImageHeroSectionInputSchema},
  output: {schema: AIImageHeroSectionOutputSchema},
  prompt: `Generate a cyberpunk-themed image based on the following prompt: {{{prompt}}}. The image should be high-quality and suitable for use as a hero section background. The image should be in PNG format and encoded as a data URI. Focus on dark, desaturated colors with neon accents, typical of cyberpunk aesthetics.`,
});

const generateHeroImageFlow = ai.defineFlow(
  {
    name: 'generateHeroImageFlow',
    inputSchema: AIImageHeroSectionInputSchema,
    outputSchema: AIImageHeroSectionOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });

    if (!media) {
      throw new Error('No image was generated.');
    }

    return {imageUrl: media.url!};
  }
);
