export type RootStackParamList = {
  MainTabs: undefined;
  ProductDetails: { barcode: string; store?: string };
  UpdateStock: { barcode: string; store?: string };
  Success: { oldStock: number; newStock: number; store: string; productName: string };
  ProductNotFound: { barcode: string; store?: string };
  AddProduct: { barcode?: string; store?: string };
};

export type TabParamList = {
  Scanner: undefined;
  History: undefined;
  Products: undefined;
  Settings: undefined;
};

export type StockRow = {
  rowNumber: number;
  barcode: string;
  productName: string;
  category: string;
  store: string;
  stock: number;
  unit: string;
  description: string;
  lastUpdated: string;
};

export type Product = {
  barcode: string;
  productName: string;
  category: string;
  unit: string;
  description: string;
  totalStock: number;
  stores: StockRow[];
};

export type ProductPayload = {
  barcode: string;
  productName: string;
  category: string;
  store: string;
  stock: number;
  unit: string;
  description?: string;
};

export type StockUpdatePayload = {
  barcode: string;
  store: string;
  action: 'add' | 'remove';
  quantity: number;
};

export type HistoryItem = {
  id: string;
  type: 'scan' | 'create' | 'update';
  barcode: string;
  productName?: string;
  store?: string;
  quantity?: number;
  oldStock?: number;
  newStock?: number;
  timestamp: string;
  message: string;
};
