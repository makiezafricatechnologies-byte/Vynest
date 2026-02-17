'use server';
/**
 * @fileOverview A Genkit flow for generating practice questions based on a given topic or study material.
 *
 * - generatePracticeQuestions - A function that handles the practice question generation process.
 * - GeneratePracticeQuestionsInput - The input type for the generatePracticeQuestions function.
 * - GeneratePracticeQuestionsOutput - The return type for the generatePracticeQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePracticeQuestionsInputSchema = z
  .object({
    topic: z
      .string()
      .optional()
      .describe(
        'An optional general topic for which to generate practice questions.'
      ),
    studyMaterial: z
      .string()
      .optional()
      .describe(
        'Optional study material (e.g., text, notes) from which to generate practice questions.'
      ),
  })
  .refine(
    data => data.topic || data.studyMaterial,
    'Either "topic" or "studyMaterial" must be provided.'
  );
export type GeneratePracticeQuestionsInput = z.infer<
  typeof GeneratePracticeQuestionsInputSchema
>;

const GeneratePracticeQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).describe('An array of practice questions.'),
});
export type GeneratePracticeQuestionsOutput = z.infer<
  typeof GeneratePracticeQuestionsOutputSchema
>;

const practiceQuestionsPrompt = ai.definePrompt({
  name: 'practiceQuestionsPrompt',
  input: {schema: GeneratePracticeQuestionsInputSchema},
  output: {schema: GeneratePracticeQuestionsOutputSchema},
  prompt: `You are an AI tutor designed to help students learn by generating practice questions.\n\n{{#if topic}}\nThe topic is: {{{topic}}}\n{{/if}}\n\n{{#if studyMaterial}}\nHere is some study material to base the questions on:\n{{{studyMaterial}}}\n{{/if}}\n\nPlease generate a list of 5 to 10 relevant practice questions based on the provided information. The questions should help a student test their knowledge and understanding. Ensure the questions cover key concepts and details.\nProvide the output as a JSON object with a single key 'questions' which is an array of strings. Each string in the array should be one practice question.`,
});

const generatePracticeQuestionsFlow = ai.defineFlow(
  {
    name: 'generatePracticeQuestionsFlow',
    inputSchema: GeneratePracticeQuestionsInputSchema,
    outputSchema: GeneratePracticeQuestionsOutputSchema,
  },
  async input => {
    const {output} = await practiceQuestionsPrompt(input);
    return output!;
  }
);

export async function generatePracticeQuestions(
  input: GeneratePracticeQuestionsInput
):
  Promise<GeneratePracticeQuestionsOutput> {
  return generatePracticeQuestionsFlow(input);
}
