import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { HistoryItem, Product } from '../utils/types';
import { fetchHistory, fetchProduct } from '../services/api';
import { stores } from '../utils/theme';

type AppContextValue = {
  selectedStore: string;
  setSelectedStore: (store: string) => void;
  currentProduct?: Product;
  setCurrentProduct: (product?: Product) => void;
  history: HistoryItem[];
  loading: boolean;
  error?: string;
  loadProduct: (barcode: string) => Promise<Product | undefined>;
  loadHistory: () => Promise<void>;
  clearError: () => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [selectedStore, setSelectedStore] = useState(stores[0]);
  const [currentProduct, setCurrentProduct] = useState<Product | undefined>();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const [isLoaded, setIsLoaded] = useState(false);

  // Persist selected store
  useEffect(() => {
    const loadStore = async () => {
      try {
        const savedStore = await AsyncStorage.getItem('selectedStore');
        if (savedStore && stores.includes(savedStore)) {
          setSelectedStore(savedStore);
        }
      } catch (e) {
        console.error('Failed to load selected store', e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadStore();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const saveStore = async () => {
      try {
        await AsyncStorage.setItem('selectedStore', selectedStore);
      } catch (e) {
        console.error('Failed to save selected store', e);
      }
    };
    saveStore();
  }, [selectedStore, isLoaded]);


  const [lastBarcodeRequested, setLastBarcodeRequested] = useState<string | undefined>();

  const loadProduct = useCallback(async (barcode: string) => {
    if (loading && lastBarcodeRequested === barcode) return;
    
    setLoading(true);
    setLastBarcodeRequested(barcode);
    setError(undefined);
    try {
      const product = await fetchProduct(barcode);
      setCurrentProduct(product);
      return product;
    } catch (err: any) {
      if (err?.response?.status === 404) {
        setCurrentProduct(undefined);
        return undefined;
      }
      setError(err?.response?.data?.message || err?.message || 'Unable to reach Agritura backend.');
      return undefined;
    } finally {
      setLoading(false);
    }
  }, [loading, lastBarcodeRequested]);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError(undefined);
    try {
      setHistory(await fetchHistory());
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to load history.');
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      selectedStore,
      setSelectedStore,
      currentProduct,
      setCurrentProduct,
      history,
      loading,
      error,
      loadProduct,
      loadHistory,
      clearError: () => setError(undefined),
    }),
    [currentProduct, error, history, loadHistory, loadProduct, loading, selectedStore],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return context;
}
