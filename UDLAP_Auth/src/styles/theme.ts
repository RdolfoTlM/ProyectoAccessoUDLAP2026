import { DefaultTheme } from '@react-navigation/native';
import Colors from './colors';
import Typography from './typography';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    background: Colors.background,
    card: Colors.card,
    text: Colors.text,
    border: Colors.border,
    notification: Colors.notification,
  },
};

export { Colors, Typography };
export { default as spacing } from './spacing';
export { default as sizes } from './sizes';
