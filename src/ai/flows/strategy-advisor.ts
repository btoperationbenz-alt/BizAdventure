'use server';

/**
 * @fileOverview Provides AI-powered business strategy tips based on the player's in-game progress.
 *
 * - getStrategyAdvice - A function that returns business strategy advice.
 * - StrategyAdviceInput - The input type for the getStrategyAdvice function.
 * - StrategyAdviceOutput - The return type for the getStrategyAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StrategyAdviceInputSchema = z.object({
  gameProgress: z
    .string()
    .describe('A description of the player current game progress.'),
  playerGoals: z
    .string()
    .describe('The player short and long-term goals in the game.'),
});
export type StrategyAdviceInput = z.infer<typeof StrategyAdviceInputSchema>;

const StrategyAdviceOutputSchema = z.object({
  advice: z.string().describe('The AI-powered business strategy advice.'),
});
export type StrategyAdviceOutput = z.infer<typeof StrategyAdviceOutputSchema>;

export async function getStrategyAdvice(input: StrategyAdviceInput): Promise<StrategyAdviceOutput> {
  return strategyAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'strategyAdvisorPrompt',
  input: {schema: StrategyAdviceInputSchema},
  output: {schema: StrategyAdviceOutputSchema},
  prompt: `You are a business strategy advisor for an in-game company.

  Provide context-aware business strategy tips based on the current in-game progress and player goals.

  In-Game Progress: {{{gameProgress}}}
  Player Goals: {{{playerGoals}}}

  Provide a concise and actionable strategy.`,
});

const strategyAdvisorFlow = ai.defineFlow(
  {
    name: 'strategyAdvisorFlow',
    inputSchema: StrategyAdviceInputSchema,
    outputSchema: StrategyAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
