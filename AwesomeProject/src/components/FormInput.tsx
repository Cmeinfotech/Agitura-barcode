import React from 'react';
import { TextInput } from 'react-native-paper';
import { StyleSheet } from 'react-native';

type Props = React.ComponentProps<typeof TextInput>;

export default function FormInput(props: Props) {
  return <TextInput mode="outlined" dense style={styles.input} outlineStyle={styles.outline} {...props} />;
}

const styles = StyleSheet.create({
  input: {
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  outline: {
    borderRadius: 7,
  },
});
