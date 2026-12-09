// Small fact tile: Feather icon, label and value (e.g. Stadium / M. A. Chidambaram Stadium).
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import type { FeatherName } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';

type Props = {
  icon: FeatherName;
  label: string;
  value: string;
};

export function InfoTile({ icon, label, value }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.tile} accessible accessibilityLabel={`${label}: ${value}`}>
      <Feather name={icon} size={theme.iconSize.md} color={theme.colors.primary} />
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    tile: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.md,
      padding: t.spacing.md,
      borderRadius: t.radius.md,
      backgroundColor: t.colors.surface,
      borderWidth: 1,
      borderColor: t.colors.border,
    },
    text: { flex: 1 },
    label: { ...t.typography.caption, color: t.colors.textMuted },
    value: { ...t.typography.body, color: t.colors.text },
  });
