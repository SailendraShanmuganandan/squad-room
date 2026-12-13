// Horizontally scrolling row of league/country filter chips.
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { useTheme, type Theme } from '../../theme';
import type { LeagueChip, LeagueChipId } from '../leagues';

type Props = {
  chips: readonly (LeagueChip & { id: LeagueChipId })[];
  selectedId: LeagueChipId;
  onSelect: (id: LeagueChipId) => void;
};

export function ChipRow({ chips, selectedId, onSelect }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {chips.map((chip) => {
        const selected = chip.id === selectedId;
        return (
          <Pressable
            key={chip.id}
            onPress={() => onSelect(chip.id)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[styles.chip, selected && styles.chipSelected]}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>{chip.label}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    row: { gap: t.spacing.sm, paddingBottom: t.spacing.md },
    chip: {
      minHeight: t.minTouch,
      paddingHorizontal: t.spacing.md,
      borderRadius: t.radius.pill,
      borderWidth: 1,
      borderColor: t.colors.borderStrong, // unselected chip outline needs 3:1 contrast
      backgroundColor: t.colors.surface,
      justifyContent: 'center',
    },
    chipSelected: { backgroundColor: t.colors.primary, borderColor: t.colors.primary },
    label: { ...t.typography.label, color: t.colors.text },
    labelSelected: { color: t.colors.onPrimary },
  });
