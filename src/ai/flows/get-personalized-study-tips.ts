'use server';
/**
 * @fileOverview A Genkit flow for generating personalized study tips.
 *
 * - getPersonalizedStudyTips - A function that generates personalized study tips based on course or subject.
 * - GetPersonalizedStudyTipsInput - The input type for the getPersonalizedStudyTips function.
 * - GetPersonalizedStudyTipsOutput - The return type for the getPersonalizedStudyTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetPersonalizedStudyTipsInputSchema = z
  .object({
    course: z
      .string()
      .optional()
      .describe('The student\'s course (e.g., "Computer Science", "Biology").'),
    subject: z
      .string()
      .optional()
      .describe('A specific subject within the course (e.g., "Data Structures", "Organic Chemistry").'),
  })
  .refine(data => data.course || data.subject, {
    message: 'Either course or subject must be provided.',
    path: ['course', 'subject'],
  });
export type GetPersonalizedStudyTipsInput = z.infer<
  typeof GetPersonalizedStudyTipsInputSchema
>;

const GetPersonalizedStudyTipsOutputSchema = z
  .string()
  .describe('Personalized study tips relevant to the provided course or subject.');
export type GetPersonalizedStudyTipsOutput = z.infer<
  typeof GetPersonalizedStudyTipsOutputSchema
>;

export async function getPersonalizedStudyTips(
  input: GetPersonalizedStudyTipsInput
): Promise<GetPersonalizedStudyTipsOutput> {
  return getPersonalizedStudyTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedStudyTipsPrompt',
  input: {schema: GetPersonalizedStudyTipsInputSchema},
  output: {schema: GetPersonalizedStudyTipsOutputSchema},
  prompt: `As an AI study companion, your goal is to provide personalized and effective study tips to students.

Generate comprehensive study tips for a student based on the following information:

Course: {{course}}
Subject: {{subject}}

Focus on strategies that are relevant to academic success and effective learning for the specified course or subject. If both course and subject are provided, prioritize tips for the specific subject within the context of the course. If only a course is provided, give general tips for that course. If only a subject is provided, give general tips for that subject.

Examples of tips could include effective note-taking, time management, active recall techniques, problem-solving approaches, or resources.

Your response should be direct and provide actionable advice.`,
});

const getPersonalizedStudyTipsFlow = ai.defineFlow(
  {
    name: 'getPersonalizedStudyTipsFlow',
    inputSchema: GetPersonalizedStudyTipsInputSchema,
    outputSchema: GetPersonalizedStudyTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
