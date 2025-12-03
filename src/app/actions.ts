
'use server';

import { z } from "zod";
import { chatbotGeneratesRelevantAnswers } from "@/ai/flows/chatbot-generates-relevant-answers";
import { chatbotGathersExternalData } from "@/ai/flows/chatbot-gathers-external-data";
import { collection, addDoc, serverTimestamp, doc, setDoc } from 'firebase/firestore';
import { initializeServerFirebase } from '@/firebase/server-init';
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import { format } from 'date-fns';
import { appendToGoogleSheet } from "@/ai/flows/appendToGoogleSheet";

const chatbotSchema = z.object({
  message: z.string(),
  chatbotSessionId: z.string().optional(),
});

export async function askChatbot(prevState: any, formData: FormData) {
  const { firestore } = initializeServerFirebase();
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
        addDoc(messagesRef, {
            senderType: 'user',
            messageText: message,
            timestamp: serverTimestamp(),
        }).catch(e => {
            const fpe = new FirestorePermissionError({path: messagesRef.path, operation: 'create', requestResourceData: {senderType: 'user', messageText: message}});
            errorEmitter.emit('permission-error', fpe);
        });
        addDoc(messagesRef, {
            senderType: 'bot',
            messageText: response.answer,
            timestamp: serverTimestamp(),
        }).catch(e => {
            const fpe = new FirestorePermissionError({path: messagesRef.path, operation: 'create', requestResourceData: {senderType: 'bot', messageText: response.answer}});
            errorEmitter.emit('permission-error', fpe);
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
    const { firestore } = initializeServerFirebase();
    const validatedFields = contactSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Please correct the errors and try again.",
        };
    }
    
    const submissionData = {
        ...validatedFields.data,
        submissionDate: serverTimestamp(),
    };

    try {
        const submissionsCollection = collection(firestore, 'contactFormSubmissions');
        await addDoc(submissionsCollection, submissionData);
        
        return { message: "Thank you for your message! We'll be in touch soon.", errors: {} };
    } catch (error) {
        const fpe = new FirestorePermissionError({path: 'contactFormSubmissions', operation: 'create', requestResourceData: submissionData });
        errorEmitter.emit('permission-error', fpe);
        return { message: "An unexpected error occurred. Please try again later.", errors: {} };
    }
}

const auditFormSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  website: z.string().url('Please enter a valid URL'),
  contactName: z.string().min(2, 'Contact name is required'),
  contactEmail: z.string().email('Please enter a valid email'),
  
  primaryGoals: z.array(z.string()).min(1, 'Please select at least one goal'),
  targetAudience: z.string().min(20, 'Please describe your target audience in at least 20 characters'),
  
  topCompetitors: z.string().min(3, 'Please list at least one competitor'),
  uniqueSellingProposition: z.string().min(20, 'Please describe your USP in at least 20 characters'),
  
  currentMarketingChannels: z.array(z.string()).min(1, 'Please select at least one channel'),
  successfulMarketingActivities: z.string().optional(),
  
  biggestMarketingChallenge: z.string().min(20, 'Please describe your biggest challenge in at least 20 characters'),
  
  monthlyMarketingBudget: z.string().min(1, 'Please select a budget range'),
  
  keyPerformanceIndicators: z.string().min(10, 'Please list the most important KPIs for you'),
  
  internalMarketingTeamSize: z.string().min(1, 'Please select your team size'),
  usedMarketingAgenciesBefore: z.enum(['yes', 'no']),
  
  toolsAndPlatforms: z.string().optional(),
  
  customerLifetimeValue: z.string().optional(),
  
  anythingElse: z.string().optional(),
  
  howYouHeard: z.string().optional(),

  preferredContactTime: z.string().min(1, 'Please select a preferred time'),
});

export async function submitAuditForm(prevState: any, formData: FormData) {
    const { firestore } = initializeServerFirebase();
    
    // Manually construct the object for safeParse because of array fields
    const objectToValidate = {
        ...Object.fromEntries(formData.entries()),
        primaryGoals: formData.getAll('primaryGoals'),
        currentMarketingChannels: formData.getAll('currentMarketingChannels'),
    };
    
    const validatedFields = auditFormSchema.safeParse(objectToValidate);

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Please correct the errors and try again.",
        };
    }
    
    const submissionData = {
        ...validatedFields.data,
        submissionDate: serverTimestamp(),
    };

    try {
        const submissionsCollection = collection(firestore, 'auditSubmissions');
        await addDoc(submissionsCollection, submissionData);
        
        return { success: true, message: "Thank you for your submission! We'll be in touch soon to schedule your free audit.", errors: {} };
    } catch (error) {
        const fpe = new FirestorePermissionError({path: 'auditSubmissions', operation: 'create', requestResourceData: submissionData });
        errorEmitter.emit('permission-error', fpe);
        return { success: false, message: "An unexpected error occurred. Please try again later.", errors: {} };
    }
}

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  meetingType: z.string().min(1, 'Please select a meeting type'),
  notes: z.string().optional(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  timezone: z.string(),
  duration: z.coerce.number(),
});


export async function submitBooking(prevState: any, formData: FormData) {
    const { firestore } = initializeServerFirebase();
    const validatedFields = bookingSchema.safeParse(Object.fromEntries(formData.entries()));

    if (!validatedFields.success) {
        return {
            success: false,
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Please correct the errors and try again.",
        };
    }

    const { data: bookingData } = validatedFields;
    const bookingsCollection = collection(firestore, 'bookings');
    const newBookingRef = doc(bookingsCollection);
    const now = new Date();

    const submissionData = {
        ...bookingData,
        id: newBookingRef.id,
        title: `${bookingData.duration} Minute Meeting with ${bookingData.name}`,
        user: bookingData.email,
        status: 'confirmed' as const,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString(),
    };
    
    const userEmailData = {
      name: submissionData.name,
      startTime: format(new Date(submissionData.startTime), "PPP 'at' p"),
      duration: submissionData.duration,
      meetingType: submissionData.meetingType,
    };
    
    const adminEmailData = {
        name: submissionData.name,
        email: submissionData.email,
        phone: submissionData.phone || 'Not provided',
        notes: submissionData.notes || 'None',
        meetingType: submissionData.meetingType,
        startTime: format(new Date(submissionData.startTime), "PPP 'at' p"),
    };

    const sheetData = {
        id: submissionData.id,
        name: submissionData.name,
        email: submissionData.email,
        phone: submissionData.phone || '',
        meetingType: submissionData.meetingType,
        notes: submissionData.notes || '',
        startTime: format(new Date(submissionData.startTime), "yyyy-MM-dd HH:mm:ss"),
        timezone: submissionData.timezone,
        status: submissionData.status,
    };

    try {
        const mailCollection = collection(firestore, 'mail');
        
        await setDoc(newBookingRef, submissionData);

        // Email to the user
        await addDoc(mailCollection, {
            to: [submissionData.email],
            template: {
                name: 'bookingConfirmation',
                data: userEmailData,
            }
        });

        // Notification email to the admin
        const adminEmail = process.env.ADMIN_EMAIL;
        if (adminEmail) {
            await addDoc(mailCollection, {
                to: [adminEmail],
                template: {
                    name: 'adminBookingNotification',
                    data: adminEmailData
                }
            });
        }
        
        // Non-blocking call to append data to Google Sheet
        appendToGoogleSheet(sheetData).catch(err => {
          console.error("Failed to append to Google Sheet:", err);
        });
        
        return { success: true, message: "Booking confirmed! You will receive an email shortly.", data: submissionData };
    } catch (error) {
        const err = error as Error;
        console.error("Booking Error:", err.message);
        const permissionError = new FirestorePermissionError({
            path: newBookingRef.path,
            operation: 'create',
            requestResourceData: submissionData,
        });
        errorEmitter.emit('permission-error', permissionError);
        return { success: false, message: `An unexpected error occurred: ${err.message}. Please try again later.`, errors: {} };
    }
}
