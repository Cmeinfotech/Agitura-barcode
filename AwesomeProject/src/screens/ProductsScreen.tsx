import React from 'react';
import { StyleSheet, View } from 'react-native';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import AppButton from '../components/AppButton';
import { colors } from '../utils/theme';
import { useNavigation } from '@react-navigation/native';

export default function ProductsScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.screen}>
      <Header title="Products" subtitle="Create products from scanned barcodes" />
      <View style={styles.content}>
        <EmptyState
          icon="package-variant-closed"
          title="Barcode-first product list"
          message="Scan a product to view stock, or create a new sheet row manually."
        />
        <AppButton icon="plus" onPress={() => navigation.navigate('AddProduct', {})}>
          Add Product
        </AppButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 22,
  },
});
