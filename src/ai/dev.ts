import { config } from 'dotenv';
config();

import '@/ai/flows/chatbot-gathers-external-data.ts';
import '@/ai/flows/chatbot-generates-relevant-answers.ts';
import '@/ai/flows/chatbot-suggest-services.ts';
import '@/ai/flows/chatbot-summarize-case-study.ts';
import '@/ai/flows/chatbot-answer-questions.ts';
import '@/ai/flows/appendToGoogleSheet.ts';
