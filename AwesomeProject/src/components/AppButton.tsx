import React from 'react';
import { Button } from 'react-native-paper';
import { StyleSheet } from 'react-native';

type Props = React.ComponentProps<typeof Button>;

export default function AppButton({ mode = 'contained', style, contentStyle, labelStyle, ...props }: Props) {
  return (
    <Button
      mode={mode}
      style={[styles.button, style]}
      contentStyle={[styles.content, contentStyle]}
      labelStyle={[styles.label, labelStyle]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 7,
  },
  content: {
    minHeight: 48,
  },
  label: {
    fontWeight: '700',
    letterSpacing: 0,
  },
});
