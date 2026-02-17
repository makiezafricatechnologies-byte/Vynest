'use server';
/**
 * @fileOverview An AI agent that summarizes academic texts.
 *
 * - summarizeAcademicText - A function that handles the academic text summarization process.
 * - SummarizeAcademicTextInput - The input type for the summarizeAcademicText function.
 * - SummarizeAcademicTextOutput - The return type for the summarizeAcademicText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAcademicTextInputSchema = z.object({
  academicText: z
    .string()
    .describe('The long academic article or document to be summarized.'),
});
export type SummarizeAcademicTextInput = z.infer<
  typeof SummarizeAcademicTextInputSchema
>;

const SummarizeAcademicTextOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the key points from the provided academic text.'
    ),
});
export type SummarizeAcademicTextOutput = z.infer<
  typeof SummarizeAcademicTextOutputSchema
>;

export async function summarizeAcademicText(
  input: SummarizeAcademicTextInput
): Promise<SummarizeAcademicTextOutput> {
  return summarizeAcademicTextFlow(input);
}

const summarizeAcademicTextPrompt = ai.definePrompt({
  name: 'summarizeAcademicTextPrompt',
  input: {schema: SummarizeAcademicTextInputSchema},
  output: {schema: SummarizeAcademicTextOutputSchema},
  prompt: `You are an expert academic summarizer. Your goal is to provide a concise and accurate summary of the key points from a given academic article or document.

Summarize the following academic text:

Academic Text: {{{academicText}}}`,
});

const summarizeAcademicTextFlow = ai.defineFlow(
  {
    name: 'summarizeAcademicTextFlow',
    inputSchema: SummarizeAcademicTextInputSchema,
    outputSchema: SummarizeAcademicTextOutputSchema,
  },
  async (input) => {
    const {output} = await summarizeAcademicTextPrompt(input);
    return output!;
  }
);
