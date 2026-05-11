import axios from 'axios';
import { resolveApiUrl } from '../config';
import { HistoryItem, Product, ProductPayload, StockUpdatePayload } from '../utils/types';

const apiUrl = resolveApiUrl();

export const api = axios.create({
  baseURL: apiUrl,
  timeout: 15000,
});

export async function fetchProduct(barcode: string): Promise<Product> {
  const response = await api.get(`/product/${encodeURIComponent(barcode)}`);
  return response.data.data;
}

export async function createProduct(payload: ProductPayload): Promise<Product> {
  const response = await api.post(`/product`, payload);
  return response.data.data;
}

export async function updateStock(payload: StockUpdatePayload) {
  const response = await api.put(`/stock/update`, payload);
  return response.data.data;
}

export async function fetchHistory(): Promise<HistoryItem[]> {
  const response = await api.get(`/history`);
  return response.data.data;
}

export function getApiUrl() {
  return apiUrl;
}
