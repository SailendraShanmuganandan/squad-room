// Home: league chips + team grid. Data logic lives in useHomeTeams.
import { useState } from 'react';
import { ActivityIndicator, RefreshControl, StyleSheet, View } from 'react-native';

import type { HomeScreenProps } from '../../../navigation/types';
import { EmptyState, ErrorState, ScreenContainer } from '../../../shared/components';
import { useTheme } from '../../theme';
import { ChipRow } from '../components/ChipRow';
import { TeamGrid } from '../components/TeamGrid';
import { useHomeTeams } from '../hooks/useHomeTeams';
import { DEFAULT_CHIP_ID, LEAGUE_CHIPS, type LeagueChipId } from '../leagues';

export function HomeScreen({ navigation }: HomeScreenProps<'HomeList'>) {
  const { colors } = useTheme();
  const [chipId, setChipId] = useState<LeagueChipId>(DEFAULT_CHIP_ID);
  const { teams, isLoading, errorMessage, isEmpty, refreshing, onRefresh, retry } =
    useHomeTeams(chipId);

  // Picks which state to show below the chips.
  const renderBody = () => {
    if (isLoading) {
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      );
    }
    if (errorMessage) {
      return (
        <View style={styles.center}>
          <ErrorState message={errorMessage} onRetry={retry} />
        </View>
      );
    }
    return (
      <TeamGrid
        teams={teams}
        onOpenTeam={(teamId) => navigation.navigate('TeamDetails', { teamId })}
        emptyComponent={
          isEmpty ? (
            <EmptyState icon="search" title="No teams found" message="Try another league." />
          ) : undefined
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
            // Android spinner disc is white by default: glaring in dark mode.
            progressBackgroundColor={colors.surface}
          />
        }
      />
    );
  };

  return (
    <ScreenContainer edges={[]}>
      <View>
        <ChipRow chips={LEAGUE_CHIPS} selectedId={chipId} onSelect={setChipId} />
      </View>
      {renderBody()}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
