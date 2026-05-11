import React, { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import { useApp } from '../context/AppContext';
import { colors } from '../utils/theme';

export default function HistoryScreen() {
  const { history, loadHistory, loading } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  }, [loadHistory]);

  return (
    <View style={styles.screen}>
      <Header title="History" subtitle="Scans and stock updates" />
      {loading && !history.length ? (
        <Loader label="Loading history..." />
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.primary} />}
        >
          {history.length ? (
            history.map(item => (
              <Card key={item.id} style={styles.card} mode="contained">
                <Card.Content>
                  <Text style={styles.type}>{item.type.toUpperCase()}</Text>
                  <Text style={styles.message}>{item.message}</Text>
                  <Text style={styles.meta}>{item.barcode} {item.store ? `- ${item.store}` : ''}</Text>
                  <Text style={styles.time}>{item.timestamp}</Text>
                </Card.Content>
              </Card>
            ))
          ) : (
            <EmptyState title="No history yet" message="Scans and stock updates will appear here." icon="history" />
          )}
        </ScrollView>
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
  card: {
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  type: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 4,
  },
  message: {
    color: colors.text,
    fontWeight: '800',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
  },
  time: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 6,
  },
});
