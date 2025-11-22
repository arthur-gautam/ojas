
'use server';

import { z } from "zod";
import { chatbotGeneratesRelevantAnswers } from "@/ai/flows/chatbot-generates-relevant-answers";
import { chatbotGathersExternalData } from "@/ai/flows/chatbot-gathers-external-data";
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

const chatbotSchema = z.object({
  message: z.string(),
  chatbotSessionId: z.string().optional(),
});

export async function askChatbot(prevState: any, formData: FormData) {
  const { firestore } = initializeFirebase();
  const validatedFields = chatbotSchema.safeParse({
    message: formData.get("message"),
    chatbotSessionId: formData.get('chatbotSessionId'),
  });

  if (!validatedFields.success) {
    return { error: "Invalid message" };
  }

  const { message, chatbotSessionId } = validatedFields.data;

  try {
    let response;
    // Simple routing logic for the chatbot
    if (message.toLowerCase().includes('data') || message.toLowerCase().includes('insights') || message.toLowerCase().includes('latest')) {
      response = await chatbotGathersExternalData({ query: message });
    } else {
      response = await chatbotGeneratesRelevantAnswers({ question: message });
    }

    if (chatbotSessionId) {
        const messagesRef = collection(firestore, 'chatbotSessions', chatbotSessionId, 'chatMessages');
        await addDoc(messagesRef, {
            senderType: 'user',
            messageText: message,
            timestamp: serverTimestamp(),
        });
        await addDoc(messagesRef, {
            senderType: 'bot',
            messageText: response.answer,
            timestamp: serverTimestamp(),
        });
    }

    return { answer: response.answer };
  } catch (error) {
    console.error("Chatbot Error:", error);
    return { error: "Sorry, I'm having trouble connecting to my brain right now." };
  }
}

const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().optional(),
    service: z.string().min(1, "Please select a service."),
    budget: z.string().min(1, "Please select a budget."),
    message: z.string().min(10, "Message should be at least 10 characters"),
});

export async function submitContactForm(prevState: any, formData: FormData) {
    const { firestore } = initializeFirebase();
    const validatedFields = contactSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Please correct the errors and try again.",
        };
    }

    try {
        const submissionsCollection = collection(firestore, 'contactFormSubmissions');
        await addDoc(submissionsCollection, {
            ...validatedFields.data,
            submissionDate: serverTimestamp(),
        });
        
        return { message: "Thank you for your message! We'll be in touch soon.", errors: {} };
    } catch (error) {
        console.error("Contact Form Error:", error);
        return { message: "An unexpected error occurred. Please try again later.", errors: {} };
    }
}
