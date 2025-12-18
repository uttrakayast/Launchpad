'use server';

/**
 * @fileOverview Implements an AI-powered spam filter for contact form submissions.
 *
 * - aiSpamFilter - A function that checks if a given contact form submission is likely spam.
 * - AISpamFilterInput - The input type for the aiSpamFilter function.
 * - AISpamFilterOutput - The return type for the aiSpamFilter function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISpamFilterInputSchema = z.object({
  name: z.string().describe('The name of the person submitting the form.'),
  email: z.string().email().describe('The email address of the person submitting the form.'),
  message: z.string().describe('The message content from the contact form.'),
});
export type AISpamFilterInput = z.infer<typeof AISpamFilterInputSchema>;

const AISpamFilterOutputSchema = z.object({
  isSpam: z.boolean().describe('Whether the message is likely spam.'),
  reason: z.string().optional().describe('The reason why the message is considered spam, if applicable.'),
});
export type AISpamFilterOutput = z.infer<typeof AISpamFilterOutputSchema>;

export async function aiSpamFilter(input: AISpamFilterInput): Promise<AISpamFilterOutput> {
  return aiSpamFilterFlow(input);
}

const aiSpamFilterPrompt = ai.definePrompt({
  name: 'aiSpamFilterPrompt',
  input: {schema: AISpamFilterInputSchema},
  output: {schema: AISpamFilterOutputSchema},
  prompt: `You are an AI spam filter designed to identify unsolicited and unwanted messages.

  Analyze the following contact form submission to determine if it is spam.

  Name: {{{name}}}
  Email: {{{email}}}
  Message: {{{message}}}

  Determine if the message is spam based on factors such as:
  - Suspicious content or language
  - Irrelevant or nonsensical information
  - Generic or template-like text
  - Presence of URLs or promotional content

  If the message is determined to be spam, explain the reason in the reason field.`,
});

const aiSpamFilterFlow = ai.defineFlow(
  {
    name: 'aiSpamFilterFlow',
    inputSchema: AISpamFilterInputSchema,
    outputSchema: AISpamFilterOutputSchema,
  },
  async input => {
    const {output} = await aiSpamFilterPrompt(input);
    return output!;
  }
);
