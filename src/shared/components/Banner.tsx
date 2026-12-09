// Coloured message box with an icon: red for errors, green for success.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../features/theme';

type Props = {
  message: string;
  variant: 'error' | 'success';
};

export function Banner({ message, variant }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  // Error uses the danger colour, success uses primary.
  const color = variant === 'error' ? theme.colors.danger : theme.colors.primary;

  return (
    <View
      style={[styles.box, { borderColor: color }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Feather
        name={variant === 'error' ? 'alert-circle' : 'check-circle'}
        size={theme.iconSize.sm}
        color={color}
      />
      <Text style={[styles.text, { color }]}>{message}</Text>
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.sm,
      padding: t.spacing.md,
      borderWidth: 1,
      borderRadius: t.radius.md,
      backgroundColor: t.colors.surface,
    },
    text: { ...t.typography.body, flex: 1 },
  });
