// Team Details: receives ONLY teamId, loads everything else itself (logic in useTeamDetails).
import { useLayoutEffect, useMemo } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { HomeScreenProps } from '../../../navigation/types';
import { EmptyState, ErrorState } from '../../../shared/components';
import { useTheme, type Theme } from '../../theme';
import { DetailsHeaderActions } from '../components/DetailsHeaderActions';
import { ExpandableText } from '../components/ExpandableText';
import { InfoTile } from '../components/InfoTile';
import { SquadSection } from '../components/SquadSection';
import { TeamHero } from '../components/TeamHero';
import { useTeamDetails } from '../hooks/useTeamDetails';

export function TeamDetailsScreen({ navigation, route }: HomeScreenProps<'TeamDetails'>) {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const { teamId } = route.params;
  const { status, team, errorMessage, retry, squad, squadStatus, retrySquad } =
    useTeamDetails(teamId);

  // HEADER ACTIONS AREA: favourite + share buttons will render inside
  // DetailsHeaderActions (top-right of the header) in later steps.
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: team ? () => <DetailsHeaderActions team={team} /> : undefined,
    });
  }, [navigation, team]);

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.center}>
        <ErrorState message={errorMessage ?? 'Could not load this team.'} onRetry={retry} />
      </View>
    );
  }

  if (status === 'notFound' || !team) {
    return (
      <View style={styles.center}>
        <EmptyState
          icon="help-circle"
          title="Team not found"
          message="This team may have been removed or the link is wrong."
        />
      </View>
    );
  }

  // "League · Country", skipping whichever is missing.
  const subtitle = [team.league, team.country].filter(Boolean).join(' · ');

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.scrollContent}>
      <TeamHero banner={team.banner} badge={team.badge} />

      <View style={styles.body}>
        <View>
          <Text style={styles.name} accessibilityRole="header">
            {team.name}
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>

        {/* Only facts the API actually has. */}
        <View style={styles.tiles}>
          {team.stadium ? <InfoTile icon="map-pin" label="Stadium" value={team.stadium} /> : null}
          {team.location ? (
            <InfoTile icon="navigation" label="Location" value={team.location} />
          ) : null}
          {team.formedYear ? (
            <InfoTile icon="calendar" label="Formed" value={team.formedYear} />
          ) : null}
        </View>

        {team.description ? (
          <View style={styles.section}>
            <Text style={styles.heading} accessibilityRole="header">
              About
            </Text>
            <ExpandableText text={team.description} />
          </View>
        ) : null}

        <SquadSection status={squadStatus} players={squad} onRetry={retrySquad} />
      </View>
    </ScrollView>
  );
}

const makeStyles = (t: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: t.colors.background },
    scrollContent: { paddingBottom: t.spacing.xl },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: t.colors.background,
    },
    body: { padding: t.spacing.md, gap: t.spacing.lg },
    name: { ...t.typography.heading, color: t.colors.text },
    subtitle: { ...t.typography.body, color: t.colors.textMuted },
    tiles: { gap: t.spacing.sm },
    section: { gap: t.spacing.sm },
    heading: { ...t.typography.title, color: t.colors.text },
  });
