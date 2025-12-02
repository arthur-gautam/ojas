# 📈 Setting Up Google Sheets Integration for Bookings

To automatically send new booking data to a Google Sheet, you need to configure API access between your Firebase project and Google Sheets. This guide will walk you through the process.

## Prerequisites

- You have a Google Cloud Platform (GCP) project. Your Firebase project is also a GCP project.
- You have a Google Sheet where you want the data to be sent.

## 1. Enable the Google Sheets API

- Go to the [Google Cloud Console API Library](https://console.cloud.google.com/apis/library/sheets.googleapis.com).
- Make sure your Firebase project is selected in the project dropdown at the top of the page.
- Click the **"Enable"** button. If it's already enabled, you're all set for this step.

## 2. Create a Service Account

A service account is a special type of Google account that an application can use to make authorized API calls.

- Navigate to the [Service Accounts page](https://console.cloud.google.com/iam-admin/serviceaccounts) in the Google Cloud Console.
- Select your Firebase project.
- Click **"+ CREATE SERVICE ACCOUNT"** at the top.
- **Service account name:** Give it a descriptive name like `sheets-booking-writer`. The Service account ID will be generated for you.
- Click **"CREATE AND CONTINUE"**.
- **Grant this service account access to project:** For the role, select **"Editor"**. This gives it broad permissions for this project. For a production app, you might want a more restricted role.
- Click **"CONTINUE"**.
- Click **"DONE"**.

## 3. Create and Download a Key

Now you need to generate a private key for the service account, which your application will use to authenticate.

- On the Service Accounts page, find the account you just created.
- Click the three-dot menu (⋮) under the "Actions" column and select **"Manage keys"**.
- Click **"ADD KEY"** > **"Create new key"**.
- Select **JSON** as the key type and click **"CREATE"**.
- A JSON file containing your credentials will be downloaded to your computer. **Treat this file like a password. Do not share it or commit it to your repository.**

## 4. Share Your Google Sheet

The service account needs permission to edit your Google Sheet.

- Open the JSON key file you just downloaded. Find the `client_email` value (it will look like an email address, e.g., `sheets-writer@your-project-id.iam.gserviceaccount.com`).
- Open your Google Sheet.
- Click the **"Share"** button in the top right corner.
- In the "Add people and groups" field, paste the `client_email` from your JSON file.
- Make sure the role is set to **"Editor"**.
- Click **"Send"** (or "Share").

## 5. Configure Your Application

The final step is to add the required information to your application's environment file.

- Open the `.env` file in the root of your project.
- **`GOOGLE_SHEET_ID`**: Get this from the URL of your Google Sheet. For example, if the URL is `https://docs.google.com/spreadsheets/d/1aBcDeFgHiJkLmNoPqRsTuVwXyZ/edit`, the ID is `1aBcDeFgHiJkLmNoPqRsTuVwXyZ`.
- **`GOOGLE_SHEET_NAME`**: This is the name of the tab (sheet) you want to write to, e.g., "Bookings" or "Sheet1".
- **`GOOGLE_SERVICE_ACCOUNT_CREDENTIALS`**:
  - Open the JSON key file you downloaded.
  - Copy the **entire contents** of the file.
  - It's very important to paste it as a **single line**. You can use an online tool to convert your JSON to a single line if needed. It must be valid JSON with escaped quotes.
  - **Example of how it should look (this is just a sample, yours will be different):**
    ```
    GOOGLE_SERVICE_ACCOUNT_CREDENTIALS='{"type": "service_account", "project_id": "your-project-id", ...}'
    ```

After saving the `.env` file, restart your development server for the changes to take effect.

That's it! When a new booking is submitted, the application will now automatically add a new row to your specified Google Sheet.
