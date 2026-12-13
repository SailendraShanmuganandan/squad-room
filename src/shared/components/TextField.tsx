// Labelled text input with error message and an optional pressable right icon.
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useTheme, type Theme } from '../../features/theme';
import type { FeatherName } from './types';

type Props = TextInputProps & {
  label: string;
  error?: string;
  rightIcon?: FeatherName;
  onRightIconPress?: () => void;
  rightIconLabel?: string; // screen-reader label, e.g. "Show password"
};

export function TextField({
  label,
  error,
  rightIcon,
  onRightIconPress,
  rightIconLabel,
  ...inputProps
}: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      {/* Border turns red when there is an error. */}
      <View style={[styles.inputRow, error ? styles.inputError : null]}>
        <TextInput
          style={styles.input}
          placeholderTextColor={theme.colors.textMuted}
          // Cursor, selection handles and iOS keyboard follow the theme.
          cursorColor={theme.colors.primary}
          selectionColor={theme.colors.primary}
          keyboardAppearance={theme.mode}
          accessibilityLabel={label}
          {...inputProps}
        />
        {rightIcon && (
          <Pressable
            onPress={onRightIconPress}
            accessibilityRole="button"
            accessibilityLabel={rightIconLabel}
            style={styles.iconButton}
          >
            <Feather name={rightIcon} size={theme.iconSize.sm} color={theme.colors.textMuted} />
          </Pressable>
        )}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    wrapper: { gap: t.spacing.xs },
    label: { ...t.typography.label, color: t.colors.text },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      minHeight: t.minTouch,
      borderWidth: 1,
      borderColor: t.colors.borderStrong, // input outline needs 3:1 contrast
      borderRadius: t.radius.md,
      backgroundColor: t.colors.surface,
      paddingLeft: t.spacing.md,
    },
    inputError: { borderColor: t.colors.danger },
    input: {
      flex: 1,
      minHeight: t.minTouch,
      ...t.typography.body,
      color: t.colors.text,
    },
    // Square 48dp hit area for the icon.
    iconButton: {
      width: t.minTouch,
      height: t.minTouch,
      alignItems: 'center',
      justifyContent: 'center',
    },
    error: { ...t.typography.caption, color: t.colors.danger },
  });
