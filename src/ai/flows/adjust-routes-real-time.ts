'use server';

/**
 * @fileOverview Adjusts routes in real-time based on traffic, employee locations, and no-show predictions.
 *
 * - adjustRoutesRealTime - A function that adjusts routes in real-time.
 * - AdjustRoutesRealTimeInput - The input type for the adjustRoutesRealTime function.
 * - AdjustRoutesRealTimeOutput - The return type for the adjustRoutesRealTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustRoutesRealTimeInputSchema = z.object({
  trafficConditions: z.string().describe('Real-time traffic conditions.'),
  employeeLocations: z.string().describe('Current locations of employees.'),
  noShowPredictions: z.string().describe('Predictions of employee no-shows.'),
  currentRoute: z.string().describe('The current route being taken.'),
});
export type AdjustRoutesRealTimeInput = z.infer<typeof AdjustRoutesRealTimeInputSchema>;

const AdjustRoutesRealTimeOutputSchema = z.object({
  adjustedRoute: z.string().describe('The adjusted route based on the input data.'),
  reasoning: z.string().describe('The reasoning behind the route adjustment.'),
});
export type AdjustRoutesRealTimeOutput = z.infer<typeof AdjustRoutesRealTimeOutputSchema>;

export async function adjustRoutesRealTime(input: AdjustRoutesRealTimeInput): Promise<AdjustRoutesRealTimeOutput> {
  return adjustRoutesRealTimeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustRoutesRealTimePrompt',
  input: {schema: AdjustRoutesRealTimeInputSchema},
  output: {schema: AdjustRoutesRealTimeOutputSchema},
  prompt: `You are an expert in route optimization. Given the current traffic conditions, employee locations, no-show predictions, and the current route, suggest an optimized route and explain your reasoning.\n\nCurrent Traffic Conditions: {{{trafficConditions}}}\nEmployee Locations: {{{employeeLocations}}}\nNo-Show Predictions: {{{noShowPredictions}}}\nCurrent Route: {{{currentRoute}}}`,
});

const adjustRoutesRealTimeFlow = ai.defineFlow(
  {
    name: 'adjustRoutesRealTimeFlow',
    inputSchema: AdjustRoutesRealTimeInputSchema,
    outputSchema: AdjustRoutesRealTimeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
