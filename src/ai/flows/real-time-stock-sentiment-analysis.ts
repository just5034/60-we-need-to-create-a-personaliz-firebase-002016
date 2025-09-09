'use server';
/**
 * @fileOverview A real-time stock sentiment analysis AI agent.
 *
 * - analyzeStockSentiment - A function that analyzes the sentiment of a stock based on recent tweets.
 * - AnalyzeStockSentimentInput - The input type for the analyzeStockSentiment function.
 * - AnalyzeStockSentimentOutput - The return type for the analyzeStockSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStockSentimentInputSchema = z.object({
  ticker: z.string().describe('The ticker symbol of the stock to analyze.'),
});
export type AnalyzeStockSentimentInput = z.infer<typeof AnalyzeStockSentimentInputSchema>;

const AnalyzeStockSentimentOutputSchema = z.object({
  sentiment: z.string().describe('A short textual sentiment analysis of the stock based on recent tweets.'),
});
export type AnalyzeStockSentimentOutput = z.infer<typeof AnalyzeStockSentimentOutputSchema>;

export async function analyzeStockSentiment(input: AnalyzeStockSentimentInput): Promise<AnalyzeStockSentimentOutput> {
  return analyzeStockSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStockSentimentPrompt',
  input: {schema: AnalyzeStockSentimentInputSchema},
  output: {schema: AnalyzeStockSentimentOutputSchema},
  prompt: `Analyze the sentiment of recent tweets about {{ticker}} and provide a short summary of the market sentiment. Focus on overall trends and key opinions expressed in the tweets.`,
});

const analyzeStockSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeStockSentimentFlow',
    inputSchema: AnalyzeStockSentimentInputSchema,
    outputSchema: AnalyzeStockSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
