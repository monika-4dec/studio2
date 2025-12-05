// This file is machine-generated - edit at your own risk.
'use server';
/**
 * @fileOverview Predicts employee no-shows to optimize transport plans.
 *
 * - predictEmployeeNoShows - Predicts employee no-shows.
 * - PredictEmployeeNoShowsInput - The input type for the predictEmployeeNoShows function.
 * - PredictEmployeeNoShowsOutput - The return type for the predictEmployeeNoShows function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictEmployeeNoShowsInputSchema = z.object({
  historicalAttendanceData: z
    .string()
    .describe('Historical attendance data, preferably in CSV format.'),
  weatherConditions: z.string().describe('Current weather conditions.'),
  shiftPatterns: z.string().describe('Employee shift patterns.'),
});
export type PredictEmployeeNoShowsInput = z.infer<
  typeof PredictEmployeeNoShowsInputSchema
>;

const PredictEmployeeNoShowsOutputSchema = z.object({
  predictedNoShows: z
    .string()
    .describe('List of employees predicted to no-show.'),
  optimizationRecommendations: z
    .string()
    .describe('Recommendations for optimizing transport plans.'),
});
export type PredictEmployeeNoShowsOutput = z.infer<
  typeof PredictEmployeeNoShowsOutputSchema
>;

export async function predictEmployeeNoShows(
  input: PredictEmployeeNoShowsInput
): Promise<PredictEmployeeNoShowsOutput> {
  return predictEmployeeNoShowsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictEmployeeNoShowsPrompt',
  input: {schema: PredictEmployeeNoShowsInputSchema},
  output: {schema: PredictEmployeeNoShowsOutputSchema},
  prompt: `You are an AI assistant designed to predict employee no-shows and provide transport optimization recommendations based on historical attendance data, current weather conditions and employee shift patterns.

  Historical Attendance Data: {{{historicalAttendanceData}}}
  Weather Conditions: {{{weatherConditions}}}
  Shift Patterns: {{{shiftPatterns}}}

  Based on the data provided, predict which employees are likely to no-show and provide recommendations to optimize the transport plans.`,
});

const predictEmployeeNoShowsFlow = ai.defineFlow(
  {
    name: 'predictEmployeeNoShowsFlow',
    inputSchema: PredictEmployeeNoShowsInputSchema,
    outputSchema: PredictEmployeeNoShowsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
