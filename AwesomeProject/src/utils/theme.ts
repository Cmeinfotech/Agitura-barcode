import { MD3LightTheme } from 'react-native-paper';

export const colors = {
  primary: '#08713f',
  primaryDark: '#055b33',
  primarySoft: '#dff4e8',
  accent: '#e8b44f',
  surface: '#ffffff',
  background: '#f5f8f3',
  text: '#173326',
  muted: '#6c7d73',
  danger: '#b3261e',
  border: '#d9e6dd',
};

export const theme = {
  ...MD3LightTheme,
  roundness: 8,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.accent,
    background: colors.background,
    surface: colors.surface,
    error: colors.danger,
  },
};

export const stores = ['Lana', 'Brunico', 'Camano Terme', 'Campo Tures'];
export const categories = ['Seeds', 'Fertilizer', 'Pesticide', 'Tools', 'Other'];
export const units = ['Bag', 'Kg', 'Litre', 'Box', 'Piece'];
