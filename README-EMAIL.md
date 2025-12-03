
# 📧 Setting Up Email Notifications for Bookings

To enable automatic email confirmations for new bookings, you need to install and configure the **Trigger Email** Firebase Extension. This is a one-time setup process.

## 1. Install the Extension

- Go to your Firebase Project Console.
- Navigate to **Build > Extensions**.
- Click on **"Explore Extensions"** and search for **"Trigger Email"**.
- Click on the extension and then click **"Install in project"**.

## 2. Configure the Extension

You will be guided through a setup wizard. Here are the settings you need to configure:

- **Cloud Functions location:** Choose a location close to your users (e.g., `us-central1`).
- **SMTP connection URI:** This is the most important step. You need to provide the connection details for an email sending service (like SendGrid, Brevo, Mailgun, or your own SMTP server).
  - The format is `smtps://<YOUR_USERNAME>:<YOUR_APP_PASSWORD>@<YOUR_SMTP_HOST>:<PORT>`
  - **Example for Gmail/Google Workspace:** `smtps://your-email@gmail.com:YOUR_APP_PASSWORD@smtp.gmail.com:465`
  - **IMPORTANT:** You must use an [App Password](https://support.google.com/accounts/answer/185833) for your Google account, not your regular password.
- **Emails collection:** Set this to `mail`. This tells the extension to watch the `/mail` collection for new documents.
- **Default FROM address:** Enter the email address you want the emails to be sent from (e.g., `noreply@yourdomain.com`).
- **Default REPLY-TO address:** (Optional) Enter an address where replies should be sent.

## 3. Create Email Templates in Firestore

The code is set up to use two different templates: one for the user and one for the admin. You need to create both of these in Firestore.

- Go to your **Firestore Database** in the Firebase Console.
- Create a new collection named `email_templates`.

### User Confirmation Template

- Inside `email_templates`, create a new document with the ID `bookingConfirmation`.
- Add the following fields to the `bookingConfirmation` document:
  - `subject` (Type: `string`): `Your Booking is Confirmed, {{name}}!`
  - `html` (Type: `string`):
    ```html
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; }
            .container { max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; }
            .header { font-size: 24px; font-weight: bold; color: #1E3A8A; }
            .details { margin-top: 20px; }
            .footer { margin-top: 20px; font-size: 12px; color: #888; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">Booking Confirmed!</div>
            <div class="details">
                <p>Hi {{name}},</p>
                <p>Thank you for booking a meeting with us. Here are your appointment details:</p>
                <ul>
                    <li><strong>Meeting Type:</strong> {{meetingType}}</li>
                    <li><strong>Date & Time:</strong> {{startTime}}</li>
                    <li><strong>Duration:</strong> {{duration}} minutes</li>
                </ul>
                <p>We look forward to speaking with you!</p>
                <p>Best regards,<br>The Ojas Digitalis Team</p>
            </div>
            <div class="footer">
                If you need to reschedule, please contact us at hello@ojasdigitalis.com.
            </div>
        </div>
    </body>
    </html>
    ```

### Admin Notification Template

- Inside `email_templates`, create another new document with the ID `adminBookingNotification`.
- Add the following fields to the `adminBookingNotification` document:
  - `subject` (Type: `string`): `New Booking Received from {{name}}`
  - `html` (Type: `string`):
    ```html
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; }
            .container { padding: 20px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>New Booking Received</h2>
            <p>A new appointment has been scheduled. Here are the details:</p>
            <ul>
                <li><strong>Name:</strong> {{name}}</li>
                <li><strong>Email:</strong> {{email}}</li>
                <li><strong>Phone:</strong> {{phone}}</li>
                <li><strong>Meeting Type:</strong> {{meetingType}}</li>
                <li><strong>Date & Time:</strong> {{startTime}}</li>
                <li><strong>Notes:</strong> {{notes}}</li>
            </ul>
        </div>
    </body>
    </html>
    ```

## 4. Deploy and Test

- Complete the extension installation. It may take a few minutes to deploy.
- Once deployed, go to the `/book` page in your app and make a test booking.
- Two documents will appear in your `/mail` collection. A few seconds later, an email should be sent to the user and another to your configured admin email.

That's it! Your automated email notification system is now active for both users and admins.
