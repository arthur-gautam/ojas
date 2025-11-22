'use server';

/**
 * @fileOverview This file defines a Genkit flow for a chatbot that provides answers to user questions about digital marketing.
 *
 * - chatbotAnswerQuestions - A function that takes a user question as input and returns an informative answer about digital marketing concepts.
 * - ChatbotAnswerQuestionsInput - The input type for the chatbotAnswerQuestions function.
 * - ChatbotAnswerQuestionsOutput - The return type for the chatbotAnswerQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAnswerQuestionsInputSchema = z.object({
  question: z.string().describe('The user\'s question about digital marketing services.'),
});
export type ChatbotAnswerQuestionsInput = z.infer<typeof ChatbotAnswerQuestionsInputSchema>;

const ChatbotAnswerQuestionsOutputSchema = z.object({
  answer: z.string().describe('The chatbot\'s answer to the user\'s question about digital marketing.'),
});
export type ChatbotAnswerQuestionsOutput = z.infer<typeof ChatbotAnswerQuestionsOutputSchema>;

export async function chatbotAnswerQuestions(input: ChatbotAnswerQuestionsInput): Promise<ChatbotAnswerQuestionsOutput> {
  return chatbotAnswerQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotAnswerQuestionsPrompt',
  input: {schema: ChatbotAnswerQuestionsInputSchema},
  output: {schema: ChatbotAnswerQuestionsOutputSchema},
  prompt: `You are a digital marketing expert. A user will ask you a question about digital marketing, and you should answer it clearly and concisely.\n\nQuestion: {{question}}`,
});

const chatbotAnswerQuestionsFlow = ai.defineFlow(
  {
    name: 'chatbotAnswerQuestionsFlow',
    inputSchema: ChatbotAnswerQuestionsInputSchema,
    outputSchema: ChatbotAnswerQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
