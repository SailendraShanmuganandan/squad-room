// Home: league chips + team grid. Data logic lives in useHomeTeams.
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';

import type { HomeScreenProps } from '../../../navigation/types';
import { EmptyState, ErrorState, ScreenContainer } from '../../../shared/components';
import { useTheme } from '../../theme';
import { ChipRow } from '../components/ChipRow';
import { TeamCard } from '../components/TeamCard';
import { useHomeTeams } from '../hooks/useHomeTeams';
import { DEFAULT_CHIP_ID, LEAGUE_CHIPS, type LeagueChipId } from '../leagues';

const TABLET_WIDTH = 600;

export function HomeScreen({ navigation }: HomeScreenProps<'HomeList'>) {
  const { colors, spacing } = useTheme();
  const { width } = useWindowDimensions();
  const [chipId, setChipId] = useState<LeagueChipId>(DEFAULT_CHIP_ID);
  const { teams, isLoading, errorMessage, isEmpty, refreshing, onRefresh, retry } =
    useHomeTeams(chipId);

  // 2 columns on phones, 3 on tablets / landscape.
  const numColumns = width >= TABLET_WIDTH ? 3 : 2;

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
      <FlatList
        // FlatList cannot change numColumns on the fly: a new key forces a fresh render.
        key={`cols-${numColumns}`}
        data={teams}
        keyExtractor={(team) => team.id}
        numColumns={numColumns}
        columnWrapperStyle={{ gap: spacing.md }}
        contentContainerStyle={{ gap: spacing.md, paddingBottom: spacing.lg, flexGrow: 1 }}
        renderItem={({ item }) => (
          // Fixed fraction of the row so a lone last card does not stretch.
          <View style={{ flex: 1 / numColumns }}>
            <TeamCard
              team={item}
              onPress={() => navigation.navigate('TeamDetails', { teamId: item.id })}
            />
          </View>
        )}
        ListEmptyComponent={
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
