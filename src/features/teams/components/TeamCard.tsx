// One team in the Home grid: badge, name, country and (if known) stadium.
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';
import type { Team } from '../types';
import { TeamBadge } from './TeamBadge';

const BADGE_SIZE = 72;

type Props = {
  team: Team;
  onPress: () => void;
};

export function TeamCard({ team, onPress }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <Card onPress={onPress} accessibilityLabel={`Open ${team.name}`}>
      <View style={styles.content}>
        <TeamBadge uri={team.badge} size={BADGE_SIZE} />
        <Text style={styles.name} numberOfLines={2}>
          {team.name}
        </Text>
        {team.country ? <Text style={styles.meta}>{team.country}</Text> : null}
        {/* Stadium is missing for some teams, so only render it when present. */}
        {team.stadium ? (
          <Text style={styles.meta} numberOfLines={1}>
            {team.stadium}
          </Text>
        ) : null}
      </View>
    </Card>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    content: { alignItems: 'center', gap: t.spacing.xs },
    name: { ...t.typography.label, color: t.colors.text, textAlign: 'center' },
    meta: { ...t.typography.caption, color: t.colors.textMuted, textAlign: 'center' },
  });
