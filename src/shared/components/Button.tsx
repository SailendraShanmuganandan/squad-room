// Pressable button with primary/secondary/link variants and a loading state.
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../features/theme';
import type { FeatherName } from './types';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'link';
  loading?: boolean;
  disabled?: boolean;
  icon?: FeatherName;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
}: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const isPrimary = variant === 'primary';
  // Text/icon colour depends on the variant.
  const contentColor = isPrimary ? theme.colors.onPrimary : theme.colors.primary;
  const inactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        (pressed || inactive) && styles.dimmed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={contentColor} />
      ) : (
        <View style={styles.row}>
          {icon && <Feather name={icon} size={theme.iconSize.sm} color={contentColor} />}
          <Text style={[styles.label, { color: contentColor }]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    base: {
      minHeight: t.minTouch,
      paddingHorizontal: t.spacing.lg,
      borderRadius: t.radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primary: { backgroundColor: t.colors.primary },
    secondary: {
      backgroundColor: t.colors.surface,
      borderWidth: 1,
      borderColor: t.colors.primary,
    },
    // Text-only, but still a full 48dp touch target.
    link: { backgroundColor: 'transparent' },
    dimmed: { opacity: 0.6 },
    row: { flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm },
    label: t.typography.label,
  });
