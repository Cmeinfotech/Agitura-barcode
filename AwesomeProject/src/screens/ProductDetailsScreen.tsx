import React, { useCallback, useEffect, useState } from 'react';
import { Alert, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Card, Text } from 'react-native-paper';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import StockCard from '../components/StockCard';
import AppButton from '../components/AppButton';
import Loader from '../components/Loader';
import { useApp } from '../context/AppContext';
import { colors } from '../utils/theme';
import { RootStackParamList } from '../utils/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

function sameStore(left?: string, right?: string) {
  return String(left || '').trim().toLowerCase() === String(right || '').trim().toLowerCase();
}

export default function ProductDetailsScreen({ navigation, route }: Props) {
  const { barcode, store } = route.params;
  const { currentProduct, loadProduct, loading, error, clearError } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      if (!currentProduct || currentProduct.barcode !== barcode) {
        const product = await loadProduct(barcode);
        if (!product && !loading && !error) {
          navigation.replace('ProductNotFound', { barcode, store });
        }
      }
    };
    fetch();
  }, [barcode, currentProduct, error, loadProduct, navigation, store, loading]);

  useEffect(() => {
    if (error) {
      Alert.alert('Agritura Scanner', error, [{ text: 'OK', onPress: clearError }]);
    }
  }, [clearError, error]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await loadProduct(barcode);
    setRefreshing(false);
  }, [barcode, loadProduct]);

  const product = currentProduct?.barcode === barcode ? currentProduct : undefined;
  const selectedStoreRow = product?.stores.find(row => sameStore(row.store, store));
  const selectedStoreName = store || 'selected store';

  return (
    <View style={styles.screen}>
      <Header title="Product Details" onBack={navigation.goBack} />
      {!product && loading ? (
        <Loader label="Loading product..." />
      ) : product ? (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
        >
          <ProductCard product={product} />
          <Card style={styles.totalCard} mode="contained">
            <Card.Content style={styles.totalContent}>
              <View>
                <Text style={styles.label}>Total Stock (All Stores)</Text>
                <Text style={styles.total}>{product.totalStock}</Text>
              </View>
              <Text style={styles.unit}>{product.unit}</Text>
            </Card.Content>
          </Card>

          <Text variant="titleSmall" style={styles.sectionTitle}>
            Store Wise Stock
          </Text>
          {store && !selectedStoreRow ? (
            <Card style={styles.missingStoreCard} mode="contained">
              <Card.Content>
                <Text style={styles.missingTitle}>No stock in {selectedStoreName.trim()}</Text>
                <Text style={styles.missingText}>
                  This barcode exists in another store. Add stock to create a row for this store.
                </Text>
                <AppButton
                  icon="plus"
                  style={styles.missingButton}
                  onPress={() => navigation.navigate('UpdateStock', { barcode, store })}
                >
                  Add Stock for {selectedStoreName.trim()}
                </AppButton>
              </Card.Content>
            </Card>
          ) : null}
          {product.stores.map(row => (
            <StockCard
              key={`${row.store}-${row.rowNumber}`}
              row={row}
              onPress={() => navigation.navigate('UpdateStock', { barcode, store: row.store })}
            />
          ))}

          <View style={styles.buttons}>
            <AppButton icon="playlist-edit" onPress={() => navigation.navigate('UpdateStock', { barcode, store })}>
              {selectedStoreRow ? 'Update Stock' : 'Add Store Stock'}
            </AppButton>
            <View style={styles.rowButtons}>
              <AppButton mode="outlined" icon="history" style={styles.flex} onPress={() => navigation.navigate('MainTabs')}>
                View History
              </AppButton>
              <AppButton mode="outlined" icon="barcode-scan" style={styles.flex} onPress={() => navigation.navigate('MainTabs')}>
                Scan Again
              </AppButton>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text>Product unavailable.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  totalCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
  },
  totalContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.muted,
    fontWeight: '700',
  },
  total: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 3,
  },
  unit: {
    color: colors.muted,
    fontWeight: '700',
    marginBottom: 6,
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: '900',
    marginBottom: 10,
  },
  buttons: {
    gap: 12,
    marginTop: 8,
  },
  rowButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  flex: {
    flex: 1,
  },
  missingStoreCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
    marginBottom: 12,
  },
  missingTitle: {
    color: colors.text,
    fontWeight: '900',
    marginBottom: 6,
  },
  missingText: {
    color: colors.muted,
    lineHeight: 20,
  },
  missingButton: {
    marginTop: 12,
  },
});
