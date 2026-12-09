// Favourites: saved teams in the same grid as Home. Works offline (no API call).
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import type { TabScreenProps } from '../../../navigation/types';
import { Button, EmptyState, ScreenContainer } from '../../../shared/components';
import { useAppSelector } from '../../../store/hooks';
import { TeamGrid } from '../../teams/components/TeamGrid';
import { useTheme } from '../../theme';
import { selectFavouriteList, selectFavouritesHydrated } from '../favouritesSlice';

export function FavouritesScreen({ navigation }: TabScreenProps<'FavouritesTab'>) {
  const { colors, spacing } = useTheme();
  const favourites = useAppSelector(selectFavouriteList);
  const hydrated = useAppSelector(selectFavouritesHydrated);

  // Storage not read yet: avoid flashing "No favourites" for a moment.
  if (!hydrated) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScreenContainer edges={[]}>
      <TeamGrid
        teams={favourites}
        // Details lives in the Home stack. initial: false keeps the Home list
        // underneath, so Back from Details goes to the list, not nowhere.
        onOpenTeam={(teamId) =>
          navigation.navigate('HomeTab', {
            screen: 'TeamDetails',
            params: { teamId },
            initial: false,
          })
        }
        emptyComponent={
          <View style={[styles.center, { gap: spacing.md }]}>
            <EmptyState
              icon="heart"
              title="No favourites yet"
              message="Tap the heart on a team to save it here."
            />
            <Button
              title="Browse teams"
              icon="search"
              onPress={() => navigation.navigate('HomeTab', { screen: 'HomeList' })}
            />
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
