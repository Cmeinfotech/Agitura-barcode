import React from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Card, Text } from 'react-native-paper';
import AppButton from '../components/AppButton';
import Header from '../components/Header';
import { colors } from '../utils/theme';
import { RootStackParamList } from '../utils/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Success'>;

export default function SuccessScreen({ navigation, route }: Props) {
  const { oldStock, newStock, store, productName } = route.params;

  return (
    <View style={styles.screen}>
      <Header title="Update Success" />
      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <MaterialCommunityIcons name="check" color={colors.primary} size={64} />
        </View>
        <Text variant="headlineSmall" style={styles.title}>Stock Updated Successfully!</Text>
        <Card style={styles.card} mode="contained">
          <Card.Content>
            <Text style={styles.store}>{store}</Text>
            <Text style={styles.product}>{productName}</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Old Stock</Text>
              <Text style={styles.value}>{oldStock}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>New Stock</Text>
              <Text style={styles.value}>{newStock}</Text>
            </View>
          </Card.Content>
        </Card>
        <AppButton icon="home" onPress={() => navigation.navigate('MainTabs')}>Back To Home</AppButton>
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
    gap: 18,
  },
  iconCircle: {
    alignSelf: 'center',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.primary,
    fontWeight: '900',
    textAlign: 'center',
  },
  card: {
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  store: {
    color: colors.primary,
    fontWeight: '900',
    fontSize: 18,
    marginBottom: 8,
  },
  product: {
    color: colors.text,
    fontWeight: '800',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  label: {
    color: colors.muted,
  },
  value: {
    color: colors.text,
    fontWeight: '900',
  },
});
