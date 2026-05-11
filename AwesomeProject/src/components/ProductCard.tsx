import React from 'react';
import { StyleSheet, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Card, Text } from 'react-native-paper';
import { Product } from '../utils/types';
import { colors } from '../utils/theme';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Card style={styles.card} mode="contained">
      <Card.Content style={styles.content}>
        <View style={styles.image}>
          <MaterialCommunityIcons name="sprout" size={34} color={colors.primary} />
          <Text style={styles.imageText}>Agritura</Text>
        </View>
        <View style={styles.details}>
          <Text variant="titleMedium" style={styles.name}>
            {product.productName}
          </Text>
          <Text style={styles.meta}>Barcode: {product.barcode}</Text>
          <Text style={styles.meta}>Category: {product.category}</Text>
          <Text style={styles.meta}>Unit: {product.unit}</Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 14,
  },
  content: {
    flexDirection: 'row',
    gap: 14,
  },
  image: {
    width: 88,
    height: 112,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f7faf4',
  },
  imageText: {
    marginTop: 4,
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    color: colors.text,
    fontWeight: '800',
    marginBottom: 8,
  },
  meta: {
    color: colors.muted,
    marginBottom: 4,
  },
});
