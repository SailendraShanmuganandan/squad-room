// Settings row: sun/moon icon, "Dark mode" label and a Switch. The whole row is tappable.
import { useMemo } from 'react';
import { Pressable, StyleSheet, Switch, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../ThemeContext';
import { selectThemeMode, setMode } from '../themeSlice';
import type { Theme } from '../tokens';

export function DarkModeRow() {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const dispatch = useAppDispatch();
  const isDark = useAppSelector(selectThemeMode) === 'dark';

  const toggle = () => {
    dispatch(setMode(isDark ? 'light' : 'dark'));
  };

  return (
    // The row is the accessible control; screen readers announce "Dark mode, switch, on/off".
    <Pressable
      onPress={toggle}
      accessibilityRole="switch"
      accessibilityLabel="Dark mode"
      accessibilityState={{ checked: isDark }}
      style={styles.row}
    >
      <Feather
        name={isDark ? 'moon' : 'sun'}
        size={theme.iconSize.md}
        color={theme.colors.primary}
      />
      <Text style={styles.label}>Dark mode</Text>
      {/* Hidden from screen readers: the row above already describes it. */}
      <Switch
        value={isDark}
        onValueChange={toggle}
        accessible={false}
        importantForAccessibility="no"
        trackColor={{ false: theme.colors.borderStrong, true: theme.colors.primary }}
        thumbColor={theme.colors.surface}
        ios_backgroundColor={theme.colors.borderStrong}
      />
    </Pressable>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.md,
      minHeight: t.minTouch,
    },
    label: { ...t.typography.body, color: t.colors.text, flex: 1 },
  });
