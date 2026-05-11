import React from 'react';
import { StyleSheet, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Text, TouchableRipple } from 'react-native-paper';
import { StockRow } from '../utils/types';
import { colors } from '../utils/theme';

export default function StockCard({ row, onPress }: { row: StockRow; onPress?: () => void }) {
  return (
    <TouchableRipple style={styles.card} borderless onPress={onPress}>
      <View style={styles.content}>
        <MaterialCommunityIcons name="warehouse" size={22} color={colors.primary} />
        <View style={styles.middle}>
          <Text style={styles.store}>{row.store}</Text>
          <Text style={styles.updated}>Updated {row.lastUpdated || 'today'}</Text>
        </View>
        <View style={styles.stockWrap}>
          <Text style={styles.stock}>{row.stock}</Text>
          <Text style={styles.unit}>{row.unit}</Text>
        </View>
        {onPress ? <MaterialCommunityIcons name="chevron-right" size={22} color={colors.muted} /> : null}
      </View>
    </TouchableRipple>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  content: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
  },
  middle: {
    flex: 1,
  },
  store: {
    color: colors.text,
    fontWeight: '800',
  },
  updated: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 3,
  },
  stockWrap: {
    alignItems: 'flex-end',
  },
  stock: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: '900',
  },
  unit: {
    color: colors.muted,
    fontSize: 12,
  },
});
