'use server';

/**
 * @fileOverview This file defines a Genkit flow for a chatbot that suggests relevant services based on user needs.
 *
 * - chatbotSuggestServices - A function that takes a user query as input and returns suggested services.
 * - ChatbotSuggestServicesInput - The input type for the chatbotSuggestServices function.
 * - ChatbotSuggestServicesOutput - The return type for the chatbotSuggestServices function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotSuggestServicesInputSchema = z.object({
  query: z.string().describe('The user query or question about their digital marketing needs.'),
});
export type ChatbotSuggestServicesInput = z.infer<typeof ChatbotSuggestServicesInputSchema>;

const ChatbotSuggestServicesOutputSchema = z.object({
  suggestions: z.string().describe('A list of suggested services relevant to the user query.'),
});
export type ChatbotSuggestServicesOutput = z.infer<typeof ChatbotSuggestServicesOutputSchema>;

export async function chatbotSuggestServices(input: ChatbotSuggestServicesInput): Promise<ChatbotSuggestServicesOutput> {
  return chatbotSuggestServicesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotSuggestServicesPrompt',
  input: {schema: ChatbotSuggestServicesInputSchema},
  output: {schema: ChatbotSuggestServicesOutputSchema},
  prompt: `You are a digital marketing expert. A user will ask you a question about their digital marketing needs. Based on their question, suggest the most relevant services offered by Ojas Digitalis. The services are: SEO & Search Marketing, Social Media Marketing, PPC & Paid Advertising, Content Marketing, Email Marketing, Web Design & Development.

User Question: {{query}}

Suggested Services:`,
});

const chatbotSuggestServicesFlow = ai.defineFlow(
  {
    name: 'chatbotSuggestServicesFlow',
    inputSchema: ChatbotSuggestServicesInputSchema,
    outputSchema: ChatbotSuggestServicesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
