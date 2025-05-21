// This file is machine-generated - do not edit!

'use server';
/**
 * @fileOverview An AI agent to generate cover letter paragraphs tailored to a user's portfolio content.
 *
 * - generateCoverLetterParagraph - A function that generates cover letter paragraphs.
 * - GenerateCoverLetterParagraphInput - The input type for the generateCoverLetterParagraph function.
 * - GenerateCoverLetterParagraphOutput - The return type for the generateCoverLetterParagraph function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCoverLetterParagraphInputSchema = z.object({
  portfolioContent: z
    .string()
    .describe('The content of the user portfolio, including project descriptions, skills, and experience.'),
  jobDescription: z.string().describe('The description of the job being applied for.'),
});

export type GenerateCoverLetterParagraphInput = z.infer<
  typeof GenerateCoverLetterParagraphInputSchema
>;

const GenerateCoverLetterParagraphOutputSchema = z.object({
  coverLetterParagraph: z
    .string()
    .describe('A cover letter paragraph tailored to the portfolio content and job description.'),
});

export type GenerateCoverLetterParagraphOutput = z.infer<
  typeof GenerateCoverLetterParagraphOutputSchema
>;

export async function generateCoverLetterParagraph(
  input: GenerateCoverLetterParagraphInput
): Promise<GenerateCoverLetterParagraphOutput> {
  return generateCoverLetterParagraphFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCoverLetterParagraphPrompt',
  input: {schema: GenerateCoverLetterParagraphInputSchema},
  output: {schema: GenerateCoverLetterParagraphOutputSchema},
  prompt: `You are an expert resume writer. Your job is to write a single compelling paragraph for a cover letter based on the details of a portfolio and a job description.

Portfolio Content: {{{portfolioContent}}}

Job Description: {{{jobDescription}}}

Cover Letter Paragraph:`,
});

const generateCoverLetterParagraphFlow = ai.defineFlow(
  {
    name: 'generateCoverLetterParagraphFlow',
    inputSchema: GenerateCoverLetterParagraphInputSchema,
    outputSchema: GenerateCoverLetterParagraphOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
