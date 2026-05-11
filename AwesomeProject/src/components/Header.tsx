import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, Text } from 'react-native-paper';
import { colors } from '../utils/theme';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
};

export default function Header({ title, subtitle, onBack }: Props) {
  return (
    <Appbar.Header style={styles.header} elevated={false}>
      {onBack ? <Appbar.BackAction color="#fff" onPress={onBack} /> : <Appbar.Action icon="menu" color="#fff" />}
      <View style={styles.titleWrap}>
        <Text variant="titleMedium" style={styles.title}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <Appbar.Action icon="lightning-bolt" color="#fff" />
    </Appbar.Header>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontWeight: '700',
  },
  subtitle: {
    color: '#d7f4e5',
    fontSize: 12,
  },
});
