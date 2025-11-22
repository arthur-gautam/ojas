
"use server";

import { z } from "zod";
import { chatbotGeneratesRelevantAnswers } from "@/ai/flows/chatbot-generates-relevant-answers";
import { chatbotGathersExternalData } from "@/ai/flows/chatbot-gathers-external-data";

const chatbotSchema = z.object({
  message: z.string(),
});

export async function askChatbot(prevState: any, formData: FormData) {
  const validatedFields = chatbotSchema.safeParse({
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return { error: "Invalid message" };
  }

  const { message } = validatedFields.data;

  try {
    let response;
    // Simple routing logic for the chatbot
    if (message.toLowerCase().includes('data') || message.toLowerCase().includes('insights') || message.toLowerCase().includes('latest')) {
      response = await chatbotGathersExternalData({ query: message });
    } else {
      response = await chatbotGeneratesRelevantAnswers({ question: message });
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
    const validatedFields = contactSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Please correct the errors and try again.",
        };
    }

    try {
        // In a real application, you would process the data here:
        // - Send an email
        // - Save to a database
        // - etc.
        console.log("Contact Form Submitted:", validatedFields.data);

        // Simulate a delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return { message: "Thank you for your message! We'll be in touch soon.", errors: {} };
    } catch (error) {
        console.error("Contact Form Error:", error);
        return { message: "An unexpected error occurred. Please try again later.", errors: {} };
    }
}
