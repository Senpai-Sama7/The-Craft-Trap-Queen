'use server';

/**
 * @fileOverview Generates product images based on product descriptions using AI.
 *
 * - generateProductImages - A function that generates product images based on a text description.
 * - GenerateProductImagesInput - The input type for the generateProductImages function.
 * - GenerateProductImagesOutput - The return type for the generateProductImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductImagesInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product for which to generate images.'),
});
export type GenerateProductImagesInput = z.infer<typeof GenerateProductImagesInputSchema>;

const GenerateProductImagesOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated product image.'),
});
export type GenerateProductImagesOutput = z.infer<typeof GenerateProductImagesOutputSchema>;

export async function generateProductImages(input: GenerateProductImagesInput): Promise<GenerateProductImagesOutput> {
  return generateProductImagesFlow(input);
}

const generateProductImagesPrompt = ai.definePrompt({
  name: 'generateProductImagesPrompt',
  input: {schema: GenerateProductImagesInputSchema},
  output: {schema: GenerateProductImagesOutputSchema},
  prompt: `Generate a visually appealing product image based on the following description for a cyberpunk e-commerce platform:

Description: {{{productDescription}}}

Please provide a URL to the generated image.
`,
});

const generateProductImagesFlow = ai.defineFlow(
  {
    name: 'generateProductImagesFlow',
    inputSchema: GenerateProductImagesInputSchema,
    outputSchema: GenerateProductImagesOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate an image of ${input.productDescription} in a cyberpunk style.`,
    });
    if (!media) {
      throw new Error('No image was generated.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
