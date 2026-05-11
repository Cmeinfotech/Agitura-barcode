import React from 'react';
import { StyleSheet, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Text } from 'react-native-paper';
import { colors } from '../utils/theme';

export default function EmptyState({ icon = 'archive-search', title, message }: { icon?: any; title: string; message: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconCircle}>
        <MaterialCommunityIcons name={icon} size={42} color={colors.primary} />
      </View>
      <Text variant="titleMedium" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    padding: 28,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    marginBottom: 18,
  },
  title: {
    color: colors.text,
    fontWeight: '800',
    textAlign: 'center',
  },
  message: {
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
});
