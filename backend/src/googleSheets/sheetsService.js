const { getSheetsClient } = require("./client");
const { COLUMN, HEADERS } = require("../utils/constants");
const { nowStamp } = require("../utils/date");

const sheetId = () => {
  const value = process.env.GOOGLE_SHEET_ID || "";
  const match = value.match(/\/spreadsheets\/d\/([^/]+)/);
  return match ? match[1] : value;
};
const sheetName = () => cleanSheetName(process.env.GOOGLE_SHEET_NAME || "Stock");
const ROW_CACHE_TTL_MS = 30000;

let headerChecked = false;
let cachedRows;
let cachedRowsAt = 0;
let resolvedSheetNameCache;

function clearRowsCache() {
  cachedRows = undefined;
  cachedRowsAt = 0;
}

function cleanSheetName(value) {
  return String(value || "")
    .normalize("NFC")
    .replace(/^\uFEFF/, "")
    .replace(/[\u200B-\u200D\u2060]/g, "")
    .replace(/\u00A0/g, " ")
    .replace(/^["']|["']$/g, "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .trim();
}

function normalizeSheetName(value) {
  return cleanSheetName(value)
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function toQuotedSheetName(name) {
  return `'${String(name || "").normalize("NFC").replace(/'/g, "''")}'`;
}

function sheetRange(name, range) {
  return `${toQuotedSheetName(name)}!${range}`;
}

async function resolveSheetName() {
  if (resolvedSheetNameCache) {
    return resolvedSheetNameCache;
  }

  const configuredName = sheetName();
  const sheets = getSheetsClient();
  const spreadsheet = await sheets.spreadsheets.get({
    spreadsheetId: sheetId(),
  });
  const sheetObjects = (spreadsheet.data.sheets || []);
  if (!sheetObjects.length) {
    const error = new Error("No sheet tabs found in the configured spreadsheet.");
    error.status = 500;
    throw error;
  }

  const configuredNormalized = normalizeSheetName(configuredName);
  // Find match using normalized names but keep the ORIGINAL title
  const exactMatch = sheetObjects.find(
    (s) => cleanSheetName(s.properties?.title) === configuredName,
  );
  const normalizedMatch = sheetObjects.find(
    (s) => normalizeSheetName(s.properties?.title) === configuredNormalized,
  );

  const matchedSheet = exactMatch || normalizedMatch || sheetObjects[0];
  resolvedSheetNameCache = matchedSheet.properties?.title;

  if (!exactMatch && !normalizedMatch) {
    console.warn(
      `GOOGLE_SHEET_NAME "${configuredName}" was not found. Falling back to "${resolvedSheetNameCache}".`,
    );
  }

  return resolvedSheetNameCache;
}

function normalizeStore(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}

async function withRangeError(rangeValue, action) {
  try {
    return await action();
  } catch (error) {
    if (String(error.message || "").includes("Unable to parse range")) {
      const configuredName = sheetName();
      const resolvedName = resolvedSheetNameCache || configuredName;
      try {
        const sheets = getSheetsClient();
        const spreadsheet = await sheets.spreadsheets.get({
          spreadsheetId: sheetId(),
        });
        const sheetNames = spreadsheet.data.sheets.map((s) => `"${s.properties.title}"`).join(", ");
        console.error(`Range error! Available sheets in this spreadsheet: ${sheetNames}`);
        error.message = `Google Sheets could not read the stock tab. Check GOOGLE_SHEET_NAME in backend/.env. Configured tab: "${configuredName}". Resolved tab: "${resolvedName}". Available tabs: ${sheetNames}. Backend sent range: ${rangeValue}. Original error: ${error.message}`;
      } catch (innerError) {
        console.error("Failed to fetch sheet list for debugging:", innerError.message);
        error.message = `Google Sheets could not read the stock tab. Check GOOGLE_SHEET_NAME in backend/.env. Backend sent range: ${rangeValue}. Original error: ${error.message}`;
      }
    }
    throw error;
  }
}

function rowToObject(row, index) {
  return {
    rowNumber: index + 2,
    barcode: String(row[COLUMN.barcode] || "").trim(),
    productName: String(row[COLUMN.productName] || "").trim(),
    category: String(row[COLUMN.category] || "").trim(),
    store: String(row[COLUMN.store] || "").trim(),
    stock: Number(row[COLUMN.stock] || 0),
    unit: String(row[COLUMN.unit] || "").trim(),
    description: String(row[COLUMN.description] || "").trim(),
    lastUpdated: String(row[COLUMN.lastUpdated] || "").trim(),
  };
}

function productFromRows(rows) {
  if (!rows.length) return null;
  const first = rows[0];
  return {
    barcode: first.barcode,
    productName: first.productName,
    category: first.category,
    unit: first.unit,
    description: first.description,
    totalStock: rows.reduce((sum, row) => sum + Number(row.stock || 0), 0),
    stores: rows,
  };
}

async function ensureHeader() {
  if (headerChecked) {
    return;
  }

  const sheets = getSheetsClient();
  const resolvedSheetName = await resolveSheetName();
  const header = sheetRange(resolvedSheetName, "A1:H1");
  const response = await withRangeError(header, () =>
    sheets.spreadsheets.values.get({
      spreadsheetId: sheetId(),
      range: header,
    }),
  );

  if (!response.data.values?.length) {
    await withRangeError(header, () =>
      sheets.spreadsheets.values.update({
        spreadsheetId: sheetId(),
        range: header,
        valueInputOption: "RAW",
        requestBody: { values: [HEADERS] },
      }),
    );
  }

  headerChecked = true;
}

async function getAllRows() {
  await ensureHeader();
  if (cachedRows && Date.now() - cachedRowsAt < ROW_CACHE_TTL_MS) {
    return cachedRows;
  }

  const sheets = getSheetsClient();
  const resolvedSheetName = await resolveSheetName();
  const rowsRange = sheetRange(resolvedSheetName, "A:H");
  const response = await withRangeError(rowsRange, () =>
    sheets.spreadsheets.values.get({
      spreadsheetId: sheetId(),
      range: rowsRange,
    }),
  );
  const values = response.data.values || [];
  cachedRows = values
    .slice(1)
    .filter((row) => row.length)
    .map(rowToObject);
  cachedRowsAt = Date.now();
  return cachedRows;
}

async function findProductByBarcode(barcode) {
  const rows = await getAllRows();
  return productFromRows(rows.filter((row) => row.barcode === String(barcode)));
}

async function addProduct(payload) {
  await ensureHeader();
  const sheets = getSheetsClient();
  const resolvedSheetName = await resolveSheetName();
  const values = [
    [
      String(payload.barcode),
      payload.productName,
      payload.category,
      payload.store,
      Number(payload.stock),
      payload.unit,
      payload.description || "",
      nowStamp(),
    ],
  ];

  const appendRange = sheetRange(resolvedSheetName, "A:H");
  await withRangeError(appendRange, () =>
    sheets.spreadsheets.values.append({
      spreadsheetId: sheetId(),
      range: appendRange,
      valueInputOption: "USER_ENTERED",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values },
    }),
  );

  clearRowsCache();
  const stamp = nowStamp();
  const newRow = {
    barcode: String(payload.barcode).trim(),
    productName: String(payload.productName).trim(),
    category: payload.category,
    store: payload.store,
    stock: Number(payload.stock),
    unit: payload.unit,
    description: payload.description || "",
    lastUpdated: stamp,
  };

  return {
    barcode: newRow.barcode,
    productName: newRow.productName,
    category: newRow.category,
    unit: newRow.unit,
    description: newRow.description,
    totalStock: newRow.stock,
    stores: [newRow],
  };
}

async function updateStock({ barcode, store, newStock }) {
  const rows = await getAllRows();
  const row = rows.find(
    (item) =>
      item.barcode === String(barcode) &&
      normalizeStore(item.store) === normalizeStore(store),
  );
  if (!row) {
    const error = new Error("Product/store stock row not found.");
    error.status = 404;
    throw error;
  }

  const sheets = getSheetsClient();
  const resolvedSheetName = await resolveSheetName();
  const updateRange = sheetRange(resolvedSheetName, `E${row.rowNumber}:H${row.rowNumber}`);
  await withRangeError(updateRange, () =>
    sheets.spreadsheets.values.update({
      spreadsheetId: sheetId(),
      range: updateRange,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[newStock, row.unit, row.description, nowStamp()]],
      },
    }),
  );

  clearRowsCache();
  return {
    oldStock: row.stock,
    newStock,
    row,
    product: await findProductByBarcode(barcode),
  };
}

module.exports = {
  getAllRows,
  findProductByBarcode,
  addProduct,
  updateStock,
  clearRowsCache,
};