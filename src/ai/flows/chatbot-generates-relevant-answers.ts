'use server';

/**
 * @fileOverview This file defines a Genkit flow for a chatbot that provides relevant answers about Ojas Digitalis' services.
 *
 * - chatbotGeneratesRelevantAnswers - A function that takes a user question as input and returns an informative answer about Ojas Digitalis' services.
 * - ChatbotGeneratesRelevantAnswersInput - The input type for the chatbotGeneratesRelevantAnswers function.
 * - ChatbotGeneratesRelevantAnswersOutput - The return type for the chatbotGeneratesRelevantAnswers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotGeneratesRelevantAnswersInputSchema = z.object({
  question: z.string().describe('The user\'s question about Ojas Digitalis\' services.'),
});
export type ChatbotGeneratesRelevantAnswersInput = z.infer<typeof ChatbotGeneratesRelevantAnswersInputSchema>;

const ChatbotGeneratesRelevantAnswersOutputSchema = z.object({
  answer: z.string().describe('The chatbot\'s answer to the user\'s question.'),
});
export type ChatbotGeneratesRelevantAnswersOutput = z.infer<typeof ChatbotGeneratesRelevantAnswersOutputSchema>;

export async function chatbotGeneratesRelevantAnswers(input: ChatbotGeneratesRelevantAnswersInput): Promise<ChatbotGeneratesRelevantAnswersOutput> {
  return chatbotGeneratesRelevantAnswersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotGeneratesRelevantAnswersPrompt',
  input: {schema: ChatbotGeneratesRelevantAnswersInputSchema},
  output: {schema: ChatbotGeneratesRelevantAnswersOutputSchema},
  prompt: `You are a chatbot for Ojas Digitalis, a full-service digital marketing company. Your goal is to provide relevant and informative answers to user questions about the company's services, so they can quickly understand how Ojas Digitalis can help grow their business.

Here's information about Ojas Digitalis:\n- Services: SEO & Search Marketing, Social Media Marketing, PPC & Paid Advertising, Content Marketing, Email Marketing, Web Design & Development\n- Target Audience: Businesses looking to improve their digital presence and ROI.\n- Key Value Proposition: Data-driven strategies that increase visibility, engagement, and ROI across all digital channels.

Now, answer the following question:

{{question}}`,
});

const chatbotGeneratesRelevantAnswersFlow = ai.defineFlow(
  {
    name: 'chatbotGeneratesRelevantAnswersFlow',
    inputSchema: ChatbotGeneratesRelevantAnswersInputSchema,
    outputSchema: ChatbotGeneratesRelevantAnswersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
