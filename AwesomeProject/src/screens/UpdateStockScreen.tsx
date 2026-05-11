import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RadioButton, Text } from 'react-native-paper';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import FormInput from '../components/FormInput';
import SelectField from '../components/SelectField';
import Loader from '../components/Loader';
import { updateStock } from '../services/api';
import { useApp } from '../context/AppContext';
import { colors, stores } from '../utils/theme';
import { RootStackParamList } from '../utils/types';

type Props = NativeStackScreenProps<RootStackParamList, 'UpdateStock'>;

function sameStore(left?: string, right?: string) {
  return String(left || '').trim().toLowerCase() === String(right || '').trim().toLowerCase();
}

export default function UpdateStockScreen({ navigation, route }: Props) {
  const { barcode, store } = route.params;
  const { currentProduct, selectedStore, setSelectedStore, loadProduct } = useApp();
  const [chosenStore, setChosenStore] = useState(store || selectedStore);
  const [action, setAction] = useState<'add' | 'remove'>('add');
  const [quantity, setQuantity] = useState('10');
  const [saving, setSaving] = useState(false);

  const currentRow = useMemo(
    () => currentProduct?.stores.find(row => sameStore(row.store, chosenStore)),
    [chosenStore, currentProduct],
  );
  const isNewStoreRow = !currentRow;
  const currentStock = currentRow?.stock || 0;
  const numericQty = Number(quantity || 0);
  const newStock = action === 'add' ? currentStock + numericQty : currentStock - numericQty;

  async function submit() {
    if (!numericQty || numericQty <= 0) {
      Alert.alert('Invalid quantity', 'Enter a quantity greater than zero.');
      return;
    }
    if (newStock < 0) {
      Alert.alert('Cannot remove stock', 'Stock cannot go below zero.');
      return;
    }
    if (isNewStoreRow && action === 'remove') {
      Alert.alert('No store stock', `This product has no stock row in ${chosenStore.trim()} yet.`);
      return;
    }

    setSaving(true);
    try {
      const result = await updateStock({ barcode, store: chosenStore, action, quantity: numericQty });
      setSelectedStore(chosenStore);
      await loadProduct(barcode);
      navigation.replace('Success', {
        oldStock: result.oldStock,
        newStock: result.newStock,
        store: chosenStore,
        productName: currentProduct?.productName || result.productName || 'Product',
      });
    } catch (err: any) {
      Alert.alert('Update failed', err?.response?.data?.message || 'Unable to update Google Sheet.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.screen}>
      <Header title="Store Stock Details" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Product</Text>
        <Text style={styles.value}>{currentProduct?.productName || 'Loading...'}</Text>
        <Text style={styles.label}>Barcode</Text>
        <Text style={styles.value}>{barcode}</Text>

        <SelectField label="Select Store" value={chosenStore} options={stores} onChange={setChosenStore} />

        <View style={styles.stockBox}>
          <Text style={styles.label}>Current Stock in {chosenStore}</Text>
          <Text style={styles.stock}>{currentStock}</Text>
          <Text style={styles.unit}>{currentProduct?.unit || currentRow?.unit || 'Units'}</Text>
          {isNewStoreRow ? (
            <Text style={styles.note}>No row exists for this store. Add stock to create one.</Text>
          ) : null}
        </View>

        <Text variant="titleSmall" style={styles.sectionTitle}>Update Stock</Text>
        <RadioButton.Group onValueChange={value => setAction(value as 'add' | 'remove')} value={action}>
          <RadioButton.Item label="Add Stock" value="add" />
          <RadioButton.Item label="Remove Stock" value="remove" disabled={isNewStoreRow} />
        </RadioButton.Group>

        <FormInput label="Quantity" keyboardType="numeric" value={quantity} onChangeText={setQuantity} />
        <View style={styles.stockBox}>
          <Text style={styles.label}>New Stock in {chosenStore}</Text>
          <Text style={[styles.stock, newStock < 0 && styles.danger]}>{Number.isFinite(newStock) ? newStock : 0}</Text>
          <Text style={styles.unit}>{currentProduct?.unit || 'Units'}</Text>
        </View>

        {saving ? (
          <Loader label="Updating sheet..." />
        ) : (
          <AppButton icon="content-save" onPress={submit}>
            {isNewStoreRow ? 'Add Store Stock' : 'Update Stock'}
          </AppButton>
        )}
      </ScrollView>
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
  },
  label: {
    color: colors.muted,
    fontWeight: '700',
    marginTop: 8,
  },
  value: {
    color: colors.text,
    fontWeight: '800',
    marginBottom: 10,
  },
  stockBox: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
  stock: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 3,
  },
  unit: {
    color: colors.muted,
    position: 'absolute',
    right: 16,
    bottom: 18,
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: '900',
    marginBottom: 4,
  },
  danger: {
    color: colors.danger,
  },
  note: {
    color: colors.muted,
    marginTop: 8,
    lineHeight: 19,
  },
});
