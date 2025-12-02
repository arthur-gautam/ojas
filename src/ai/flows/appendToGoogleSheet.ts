'use server';
/**
 * @fileOverview A Genkit flow for appending booking data to a Google Sheet.
 *
 * - appendToGoogleSheet - A function that takes booking data and adds it as a new row.
 * - AppendToGoogleSheetInput - The input type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { google } from 'googleapis';

const AppendToGoogleSheetInputSchema = z.object({
  id: z.string().describe("Unique identifier for the booking."),
  name: z.string().describe("Full name of the person booking."),
  email: z.string().email().describe("Email address of the person booking."),
  phone: z.string().optional().describe("Optional phone number."),
  meetingType: z.string().describe("Purpose of the meeting."),
  notes: z.string().optional().describe("Additional notes from the user."),
  startTime: z.string().describe("The scheduled start time of the meeting (formatted as YYYY-MM-DD HH:mm:ss)."),
  timezone: z.string().describe("The timezone the booking was made in."),
  status: z.string().describe("The status of the booking (e.g., 'confirmed')."),
});
export type AppendToGoogleSheetInput = z.infer<typeof AppendToGoogleSheetInputSchema>;

export async function appendToGoogleSheet(input: AppendToGoogleSheetInput): Promise<{ success: boolean; message: string }> {
  return appendToGoogleSheetFlow(input);
}

const appendToGoogleSheetFlow = ai.defineFlow(
  {
    name: 'appendToGoogleSheetFlow',
    inputSchema: AppendToGoogleSheetInputSchema,
    outputSchema: z.object({ success: z.boolean(), message: z.string() }),
  },
  async (bookingData) => {
    const sheetId = process.env.GOOGLE_SHEET_ID;
    const sheetName = process.env.GOOGLE_SHEET_NAME;
    const creds = process.env.GOOGLE_SERVICE_ACCOUNT_CREDENTIALS;

    if (!sheetId || !sheetName || !creds) {
      const message = "Google Sheets environment variables are not configured. Please check your .env file.";
      console.warn(message);
      // Return success to not block the user flow, but log the configuration issue.
      return { success: true, message };
    }

    try {
      const credentials = JSON.parse(creds);
      
      const auth = new google.auth.GoogleAuth({
        credentials,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      const sheets = google.sheets({ version: 'v4', auth });

      const range = `${sheetName}!A:I`; // Assuming 9 columns

      // The order of values must match the column order in your Google Sheet
      const values = [
        [
          bookingData.id,
          bookingData.name,
          bookingData.email,
          bookingData.phone,
          bookingData.meetingType,
          bookingData.notes,
          bookingData.startTime,
          bookingData.timezone,
          bookingData.status,
        ],
      ];
      
      // Check if headers are present. If not, add them.
      const getResponse = await sheets.spreadsheets.values.get({
        spreadsheetId: sheetId,
        range: `${sheetName}!1:1`,
      });

      if (!getResponse.data.values || getResponse.data.values.length === 0) {
        await sheets.spreadsheets.values.update({
            spreadsheetId: sheetId,
            range: `${sheetName}!A1`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [Object.keys(bookingData)], // Using the keys from the input schema as headers
            },
        });
      }

      await sheets.spreadsheets.values.append({
        spreadsheetId: sheetId,
        range: range,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: values,
        },
      });

      return { success: true, message: 'Successfully appended data to Google Sheet.' };

    } catch (error) {
      const err = error as Error;
      console.error('Error appending to Google Sheet:', err.message);
      // We throw the error here to be caught by the calling function's catch block.
      throw new Error(`Failed to append to Google Sheet: ${err.message}`);
    }
  }
);
