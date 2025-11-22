'use server';
/**
 * @fileOverview An AI agent that allows the chatbot to use external tools to gather digital marketing data and insights.
 *
 * - chatbotGathersExternalData - A function that handles the chatbot's data gathering process.
 * - ChatbotGathersExternalDataInput - The input type for the chatbotGathersExternalData function.
 * - ChatbotGathersExternalDataOutput - The return type for the chatbotGathersExternalData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define schemas for tool input and output
const GetLatestMarketingDataInputSchema = z.object({
  topic: z.string().describe('The specific digital marketing topic to research.'),
});

const GetLatestMarketingDataOutputSchema = z.object({
  insights: z.string().describe('A summary of the latest data and insights on the specified topic.'),
});

// Define tool to get latest marketing data
const getLatestMarketingData = ai.defineTool(
  {
    name: 'getLatestMarketingData',
    description: 'Retrieves the latest digital marketing data and insights on a specific topic.',
    inputSchema: GetLatestMarketingDataInputSchema,
    outputSchema: GetLatestMarketingDataOutputSchema,
  },
  async (input) => {
    // Placeholder implementation - replace with actual data retrieval logic
    // This could involve calling a marketing API, scraping a website, or querying a database
    console.log(`Simulating retrieval of marketing data for topic: ${input.topic}`);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network request
    const fakeInsights = `Latest insights on ${input.topic}: AI is transforming ${input.topic}. Consider that users are adopting AI at an unprecedented rate, which means if you are not adapting your strategy, you will fall behind.`;
    return { insights: fakeInsights };
  }
);

const ChatbotGathersExternalDataInputSchema = z.object({
  query: z.string().describe('The user query or question.'),
});

const ChatbotGathersExternalDataOutputSchema = z.object({
  answer: z.string().describe('The chatbot response to the user query.'),
});

export type ChatbotGathersExternalDataInput = z.infer<typeof ChatbotGathersExternalDataInputSchema>;
export type ChatbotGathersExternalDataOutput = z.infer<typeof ChatbotGathersExternalDataOutputSchema>;

export async function chatbotGathersExternalData(input: ChatbotGathersExternalDataInput): Promise<ChatbotGathersExternalDataOutput> {
  return chatbotGathersExternalDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotGathersExternalDataPrompt',
  input: { schema: ChatbotGathersExternalDataInputSchema },
  output: { schema: ChatbotGathersExternalDataOutputSchema },
  tools: [getLatestMarketingData],
  system: `You are a helpful digital marketing assistant. Use the available tools to gather the latest digital marketing data and insights to provide comprehensive answers to user questions. If the user asks about a specific marketing topic, use the getLatestMarketingData tool to get information about that topic. If you are unable to answer the question, respond that you don't know.`,
  prompt: `{{query}}`,
});

const chatbotGathersExternalDataFlow = ai.defineFlow(
  {
    name: 'chatbotGathersExternalDataFlow',
    inputSchema: ChatbotGathersExternalDataInputSchema,
    outputSchema: ChatbotGathersExternalDataOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
