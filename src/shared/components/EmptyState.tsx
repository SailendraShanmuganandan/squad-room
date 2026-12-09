// Centred icon + title + message, shown when a list has nothing to display.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../features/theme';
import type { FeatherName } from './types';

type Props = {
  icon?: FeatherName;
  title: string;
  message?: string;
};

export function EmptyState({ icon = 'inbox', title, message }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Feather name={icon} size={theme.iconSize.lg} color={theme.colors.textMuted} />
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: t.spacing.xl,
      gap: t.spacing.sm,
    },
    title: { ...t.typography.title, color: t.colors.text, textAlign: 'center' },
    message: { ...t.typography.body, color: t.colors.textMuted, textAlign: 'center' },
  });
