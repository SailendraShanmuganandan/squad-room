// Squad preview: loading row, compact error row with Retry, or the player list.
// Renders nothing when there are no players ('hidden').
import { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Button, Card } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';
import type { SquadStatus } from '../hooks/useTeamDetails';
import type { Player } from '../types';
import { PlayerRow } from './PlayerRow';

type Props = {
  status: SquadStatus;
  players: Player[];
  onRetry: () => void;
};

export function SquadSection({ status, players, onRetry }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  if (status === 'hidden') return null;

  return (
    <View style={styles.section}>
      <Text style={styles.heading} accessibilityRole="header">
        Squad preview
      </Text>
      <Card>
        {status === 'loading' ? (
          <ActivityIndicator color={theme.colors.primary} accessibilityLabel="Loading squad" />
        ) : null}

        {status === 'error' ? (
          <View style={styles.errorRow}>
            <Feather name="alert-circle" size={theme.iconSize.sm} color={theme.colors.danger} />
            <Text style={styles.errorText}>Squad unavailable</Text>
            <Button title="Retry" variant="link" onPress={onRetry} />
          </View>
        ) : null}

        {status === 'ready'
          ? players.map((player) => <PlayerRow key={player.id} player={player} />)
          : null}
      </Card>
    </View>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    section: { gap: t.spacing.sm },
    heading: { ...t.typography.title, color: t.colors.text },
    errorRow: { flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm },
    errorText: { ...t.typography.body, color: t.colors.text, flex: 1 },
  });
