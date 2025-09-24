# Google Sheets Integration Setup

To export your website data to Google Sheets, follow these steps:

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Mauritania Embassy Data"
4. Copy the spreadsheet ID from the URL (the long string between `/d/` and `/edit`)
5. Replace the `spreadsheetId` in `server.js` with your actual spreadsheet ID

## Step 2: Set up Google Sheets API

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable the Google Sheets API
4. Create credentials (Service Account)
5. Download the JSON key file
6. Place it in your project folder as `credentials.json`

## Step 3: Update the server configuration

Replace the Google Sheets configuration in `server.js`:

```javascript
const GOOGLE_SHEETS_CONFIG = {
  spreadsheetId: 'YOUR_SPREADSHEET_ID_HERE',
  range: 'Sheet1!A:Z',
  credentials: require('./credentials.json')
};
```

## Step 4: Install additional dependencies

```bash
npm install googleapis
```

## Step 5: Update the export function

The current export function is a placeholder. You can implement the full Google Sheets integration using the Google Sheets API.

## Alternative: Use the Admin Dashboard

For now, you can use the admin dashboard at `http://localhost:3000/admin` to:

1. View all registered users
2. View all contact messages
3. Export data to CSV files
4. See real-time statistics

The admin dashboard automatically updates every 30 seconds and provides all the functionality you need to manage your website data.
