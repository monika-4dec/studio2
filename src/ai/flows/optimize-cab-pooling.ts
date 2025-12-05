'use server';

/**
 * @fileOverview This file defines a Genkit flow for dynamically adjusting cab pooling in real-time based on no-show predictions and employee locations.
 *
 * - optimizeCabPooling - A function that handles the cab pooling optimization process.
 * - OptimizeCabPoolingInput - The input type for the optimizeCabPooling function.
 * - OptimizeCabPoolingOutput - The return type for the optimizeCabPooling function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeCabPoolingInputSchema = z.object({
  noShowPredictions: z
    .record(z.string(), z.number())
    .describe(
      'A record (map) of employee IDs to their no-show probability (number between 0 and 1).'
    ),
  employeeLocations: z
    .record(z.string(), z.object({latitude: z.number(), longitude: z.number()}))
    .describe(
      'A record (map) of employee IDs to their current location (latitude and longitude).'
    ),
  currentCabPools: z
    .array(z.array(z.string()))
    .describe('A list of current cab pools, where each pool is a list of employee IDs.'),
  maxCabCapacity: z
    .number()
    .describe('The maximum number of employees that can be in a single cab.'),
});

export type OptimizeCabPoolingInput = z.infer<typeof OptimizeCabPoolingInputSchema>;

const OptimizeCabPoolingOutputSchema = z.object({
  optimizedCabPools: z
    .array(z.array(z.string()))
    .describe('A list of optimized cab pools based on no-show predictions and employee locations.'),
  explanation: z
    .string()
    .describe(
      'A detailed explanation of how the cab pools were optimized, including reasoning about no-show predictions and locations.'
    ),
});

export type OptimizeCabPoolingOutput = z.infer<typeof OptimizeCabPoolingOutputSchema>;

export async function optimizeCabPooling(
  input: OptimizeCabPoolingInput
): Promise<OptimizeCabPoolingOutput> {
  return optimizeCabPoolingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeCabPoolingPrompt',
  input: {schema: OptimizeCabPoolingInputSchema},
  output: {schema: OptimizeCabPoolingOutputSchema},
  prompt: `You are an expert transport optimization specialist. You are given information about employee no-show predictions, employee locations, current cab pools, and maximum cab capacity. Your goal is to optimize the cab pools to minimize transportation costs and ensure efficient resource utilization.

No-show Predictions:
{{#each noShowPredictions}}
- Employee ID: {{@key}}, No-show Probability: {{this}}
{{/each}}

Employee Locations:
{{#each employeeLocations}}
- Employee ID: {{ @key }}, Location: Latitude {{this.latitude}}, Longitude {{this.longitude}}
{{/each}}

Current Cab Pools:
{{#each currentCabPools}}
- Cab Pool: {{this}}
{{/each}}

Maximum Cab Capacity: {{maxCabCapacity}}

Based on this information, optimize the cab pools. Consider the following:

*   Employees with high no-show probabilities should be removed from cab pools to avoid unnecessary costs.
*   Employees who are located close to each other should be grouped in the same cab pool to minimize travel distance.
*   The number of employees in each cab pool should not exceed the maximum cab capacity.

Return the optimized cab pools and a detailed explanation of how you optimized them. Be specific about which employees were removed or added to which cab pools, and why.

{{output.schema.description}}.
`,
});

const optimizeCabPoolingFlow = ai.defineFlow(
  {
    name: 'optimizeCabPoolingFlow',
    inputSchema: OptimizeCabPoolingInputSchema,
    outputSchema: OptimizeCabPoolingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
