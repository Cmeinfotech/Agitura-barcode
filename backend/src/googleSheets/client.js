const fs = require('fs');
const { google } = require('googleapis');

let cachedClient;

function loadCredentials() {
  if (process.env.GOOGLE_CREDENTIALS_JSON_PATH && fs.existsSync(process.env.GOOGLE_CREDENTIALS_JSON_PATH)) {
    const raw = fs.readFileSync(process.env.GOOGLE_CREDENTIALS_JSON_PATH, 'utf8');
    return JSON.parse(raw);
  }

  if (process.env.GOOGLE_CREDENTIALS_JSON) {
    return JSON.parse(process.env.GOOGLE_CREDENTIALS_JSON);
  }

  return {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };
}

function getSheetsClient() {
  if (cachedClient) {
    return cachedClient;
  }

  const credentials = loadCredentials();
  const email = credentials.client_email;
  const privateKey = credentials.private_key;

  if (!process.env.GOOGLE_SHEET_ID || !email || !privateKey) {
    const error = new Error('Google Sheets environment variables are not configured.');
    error.status = 500;
    throw error;
  }

  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  cachedClient = google.sheets({ version: 'v4', auth });
  return cachedClient;
}

module.exports = { getSheetsClient };
