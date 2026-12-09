// One player in the squad preview: photo (or user icon), name, position and nationality.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Avatar } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';
import type { Player } from '../types';

const PHOTO_SIZE = 48;

type Props = {
  player: Player;
};

export function PlayerRow({ player }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  // "Batsman · India", skipping whichever is missing.
  const details = [player.position, player.nationality].filter(Boolean).join(' · ');

  return (
    <View style={styles.row}>
      <Avatar uri={player.photo} size={PHOTO_SIZE} label={`Photo of ${player.name}`} />
      <View style={styles.text}>
        <Text style={styles.name}>{player.name}</Text>
        {details ? <Text style={styles.details}>{details}</Text> : null}
      </View>
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: t.spacing.md,
      minHeight: t.minTouch,
      paddingVertical: t.spacing.xs,
    },
    text: { flex: 1 },
    name: { ...t.typography.label, color: t.colors.text },
    details: { ...t.typography.caption, color: t.colors.textMuted },
  });
