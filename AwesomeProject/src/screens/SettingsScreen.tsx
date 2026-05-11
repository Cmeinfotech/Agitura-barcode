import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import Header from '../components/Header';
import { getApiUrl } from '../services/api';
import { colors } from '../utils/theme';

export default function SettingsScreen() {
  return (
    <View style={styles.screen}>
      <Header title="Settings" subtitle="Connection details" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card} mode="contained">
          <Card.Content>
            <Text style={styles.label}>Backend API</Text>
            <Text style={styles.value}>{getApiUrl()}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.card} mode="contained">
          <Card.Content>
            <Text style={styles.label}>Offline-friendly UI</Text>
            <Text style={styles.value}>Network failures show recoverable messages and keep the scanner usable.</Text>
          </Card.Content>
        </Card>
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
  card: {
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  label: {
    color: colors.muted,
    fontWeight: '800',
    marginBottom: 6,
  },
  value: {
    color: colors.text,
    lineHeight: 20,
  },
});
