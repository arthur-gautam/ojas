'use server';

/**
 * @fileOverview An AI agent that allows the chatbot to summarize specific case studies from Ojas Digitalis.
 *
 * - chatbotSummarizeCaseStudy - A function that handles the chatbot's case study summarization process.
 * - ChatbotSummarizeCaseStudyInput - The input type for the chatbotSummarizeCaseStudy function.
 * - ChatbotSummarizeCaseStudyOutput - The return type for the chatbotSummarizeCaseStudy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define schemas for tool input and output
const GetCaseStudySummaryInputSchema = z.object({
  caseStudyName: z.string().describe('The name or title of the case study to summarize.'),
});

const GetCaseStudySummaryOutputSchema = z.object({
  summary: z.string().describe('A brief summary of the specified case study.'),
});

// Define tool to get case study summary
const getCaseStudySummary = ai.defineTool(
  {
    name: 'getCaseStudySummary',
    description: 'Retrieves a summary of a specific case study from Ojas Digitalis.',
    inputSchema: GetCaseStudySummaryInputSchema,
    outputSchema: GetCaseStudySummaryOutputSchema,
  },
  async (input) => {
    // Placeholder implementation - replace with actual data retrieval logic
    // This could involve querying a database or CMS for case study details
    console.log(`Simulating retrieval of case study summary for: ${input.caseStudyName}`);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network request
    const fakeSummary = `Summary of ${input.caseStudyName}: Ojas Digitalis helped a client increase their organic traffic by 312% through a comprehensive SEO strategy.`;
    return { summary: fakeSummary };
  }
);

const ChatbotSummarizeCaseStudyInputSchema = z.object({
  query: z.string().describe('The user query or question, asking for a case study summary.'),
});

const ChatbotSummarizeCaseStudyOutputSchema = z.object({
  answer: z.string().describe('The chatbot response to the user query, providing the case study summary.'),
});

export type ChatbotSummarizeCaseStudyInput = z.infer<typeof ChatbotSummarizeCaseStudyInputSchema>;
export type ChatbotSummarizeCaseStudyOutput = z.infer<typeof ChatbotSummarizeCaseStudyOutputSchema>;

export async function chatbotSummarizeCaseStudy(input: ChatbotSummarizeCaseStudyInput): Promise<ChatbotSummarizeCaseStudyOutput> {
  return chatbotSummarizeCaseStudyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotSummarizeCaseStudyPrompt',
  input: { schema: ChatbotSummarizeCaseStudyInputSchema },
  output: { schema: ChatbotSummarizeCaseStudyOutputSchema },
  tools: [getCaseStudySummary],
  system: `You are a helpful digital marketing assistant for Ojas Digitalis. Use the available tools to provide summaries of specific case studies when asked by the user. If the user asks for a summary of a case study, use the getCaseStudySummary tool. If you are unable to answer the question, respond that you don't know.`,
  prompt: `{{query}}`,
});

const chatbotSummarizeCaseStudyFlow = ai.defineFlow(
  {
    name: 'chatbotSummarizeCaseStudyFlow',
    inputSchema: ChatbotSummarizeCaseStudyInputSchema,
    outputSchema: ChatbotSummarizeCaseStudyOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
