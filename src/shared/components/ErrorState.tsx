// Error icon + message + Retry button, shown when a request fails.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../features/theme';
import { Button } from './Button';

type Props = {
  message: string;
  onRetry: () => void;
  retrying?: boolean; // shows a spinner on the button while retrying
};

export function ErrorState({ message, onRetry, retrying = false }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.container} accessibilityRole="alert">
      <Feather name="alert-triangle" size={theme.iconSize.lg} color={theme.colors.danger} />
      <Text style={styles.message}>{message}</Text>
      <Button title="Retry" icon="refresh-cw" onPress={onRetry} loading={retrying} />
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: t.spacing.xl,
      gap: t.spacing.md,
    },
    message: { ...t.typography.body, color: t.colors.text, textAlign: 'center' },
  });
