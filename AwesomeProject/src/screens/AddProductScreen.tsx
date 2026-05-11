import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TextInput } from 'react-native-paper';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import FormInput from '../components/FormInput';
import SelectField from '../components/SelectField';
import Loader from '../components/Loader';
import BarcodeScannerModal from '../components/BarcodeScannerModal';
import { createProduct } from '../services/api';
import { useApp } from '../context/AppContext';
import { categories, colors, stores, units } from '../utils/theme';
import { RootStackParamList } from '../utils/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddProduct'>;

export default function AddProductScreen({ navigation, route }: Props) {
  const { setCurrentProduct, setSelectedStore } = useApp();
  const [barcode, setBarcode] = useState(route.params?.barcode || '');
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [store, setStore] = useState(route.params?.store || stores[0]);
  const [stock, setStock] = useState('25');
  const [unit, setUnit] = useState(units[0]);
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [isScannerVisible, setIsScannerVisible] = useState(false);

  async function submit() {
    if (!barcode.trim() || !productName.trim() || !stock.trim()) {
      Alert.alert('Missing details', 'Barcode, product name and initial stock are required.');
      return;
    }
    const numericStock = Number(stock);
    if (!Number.isFinite(numericStock) || numericStock < 0) {
      Alert.alert('Invalid stock', 'Initial stock must be zero or more.');
      return;
    }

    setSaving(true);
    try {
      const product = await createProduct({
        barcode: barcode.trim(),
        productName: productName.trim(),
        category,
        store,
        stock: numericStock,
        unit,
        description: description.trim(),
      });
      setCurrentProduct(product);
      setSelectedStore(store);
      navigation.replace('ProductDetails', { barcode: product.barcode, store });
    } catch (err: any) {
      Alert.alert('Save failed', err?.response?.data?.message || 'Unable to save product.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.screen}>
      <Header title="Add New Product" onBack={navigation.goBack} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <FormInput
          label="Barcode"
          value={barcode}
          onChangeText={setBarcode}
          keyboardType="number-pad"
          right={<TextInput.Icon icon="barcode-scan" onPress={() => setIsScannerVisible(true)} />}
        />
        <FormInput label="Product Name" value={productName} onChangeText={setProductName} />
        <SelectField label="Category" value={category} options={categories} onChange={setCategory} />
        <SelectField label="Select Store" value={store} options={stores} onChange={setStore} />
        <FormInput label="Initial Stock" value={stock} onChangeText={setStock} keyboardType="numeric" />
        <SelectField label="Unit" value={unit} options={units} onChange={setUnit} />
        <FormInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />
        {saving ? <Loader label="Saving product..." /> : <AppButton icon="content-save" onPress={submit}>Save Product</AppButton>}
      </ScrollView>

      <BarcodeScannerModal
        visible={isScannerVisible}
        onClose={() => setIsScannerVisible(false)}
        onScan={(code) => {
          setBarcode(code);
          setIsScannerVisible(false);
        }}
      />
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
});
