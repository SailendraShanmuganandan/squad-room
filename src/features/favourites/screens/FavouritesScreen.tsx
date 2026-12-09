// PLACEHOLDER Favourites screen: empty state until favourites are built.
import { StyleSheet, View } from 'react-native';

import { EmptyState, ScreenContainer } from '../../../shared/components';

export function FavouritesScreen() {
  return (
    <ScreenContainer edges={[]}>
      <View style={styles.center}>
        <EmptyState
          icon="heart"
          title="No favourites yet"
          message="Tap the heart on a team to save it here."
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center' },
});
