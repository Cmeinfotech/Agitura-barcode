import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import EmptyState from '../components/EmptyState';
import AppButton from '../components/AppButton';
import Header from '../components/Header';
import { colors } from '../utils/theme';
import { RootStackParamList } from '../utils/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductNotFound'>;

export default function ProductNotFoundScreen({ navigation, route }: Props) {
  const { barcode, store } = route.params;

  return (
    <View style={styles.screen}>
      <Header title="Product Not Found" onBack={navigation.goBack} />
      <View style={styles.content}>
        <EmptyState
          icon="package-variant-remove"
          title="Product not found"
          message="This barcode is not available in your stock sheet yet."
        />
        <AppButton icon="plus" onPress={() => navigation.navigate('AddProduct', { barcode, store })}>
          Add New Product
        </AppButton>
        <AppButton mode="outlined" icon="barcode-scan" onPress={() => navigation.navigate('MainTabs')}>
          Scan Again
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
    gap: 12,
  },
});
