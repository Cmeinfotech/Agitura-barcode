# Agritura Scanner

Full-stack mobile stock scanner for agriculture store inventory. The Expo app scans a barcode, calls the Express API, and stores product stock rows in Google Sheets.

## Project Layout

- `AwesomeProject/` - React Native Expo mobile app.
- `backend/` - Node.js + Express API with Google Sheets integration.
- `backend/sample-data.csv` - dummy data matching the required sheet columns.

## Google Sheet Columns

Create a sheet tab named `Stock` with this header row:

```csv
Barcode,Product Name,Category,store,Stock,Unit,Description,Last Updated
```

The same barcode can appear multiple times, once per store.

## Google Service Account Setup

1. In Google Cloud, enable the Google Sheets API.
2. Create a service account and create a JSON key.
3. Share your Google Sheet with the service account `client_email` as an editor.
4. Put the JSON file at `backend/secrets/service-account.json`.
5. Copy `backend/.env.example` to `backend/.env` and set:

```env
GOOGLE_SHEET_ID=your_sheet_id_from_the_url
GOOGLE_SHEET_NAME=Stock
GOOGLE_CREDENTIALS_JSON_PATH=C:\Users\nandi\OneDrive\Desktop\Agritura-App\backend\secrets\service-account.json
```

Security note: the credential shown in your screenshot includes a private key. Delete that key in Google Cloud IAM and generate a fresh JSON key before running this in production.

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

API base URL: `http://localhost:5000/api`

Routes:

- `GET /api/product/:barcode`
- `POST /api/product`
- `PUT /api/stock/update`
- `GET /api/history`

## Mobile App Setup

```bash
cd AwesomeProject
npm install
copy .env.example .env
npm start
```

Set `EXPO_PUBLIC_API_URL` in `AwesomeProject/.env`.

For a real phone, do not use `localhost`; use your computer LAN IP, for example:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.10:5000/api
```

## App Flow

1. Select Store on scanner screen.
2. Scan barcode or use the sample barcode button.
3. Existing products open product details with Store-wise stock.
4. Unknown barcodes open product-not-found flow.
5. Add products and stock updates write directly to Google Sheets.

## Dummy Sheet Data

Import `backend/sample-data.csv` into the `Stock` sheet tab to test barcode `8901234567890`.
